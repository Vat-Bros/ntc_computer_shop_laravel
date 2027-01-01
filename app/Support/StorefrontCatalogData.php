<?php

namespace App\Support;

use Illuminate\Support\Collection;
use Illuminate\Support\Facades\DB;

class StorefrontCatalogData
{
    public function toArray(): array
    {
        return [
            'T' => $this->translations(),
            'D' => $this->builds(),
            'CATALOG' => $this->catalog(),
        ];
    }

    private function translations(): array
    {
        $translations = [];

        foreach (DB::table('storefront_translations')->get() as $translation) {
            $translations[$translation->locale][$translation->translation_key] = $translation->value;
        }

        return $translations;
    }

    private function builds(): array
    {
        $builds = [];
        $parts = DB::table('pc_build_parts')
            ->orderBy('display_order')
            ->get()
            ->groupBy('pc_build_id');

        foreach (DB::table('pc_builds')->orderBy('display_order')->get() as $build) {
            $data = [];

            foreach ($parts->get($build->id, collect()) as $part) {
                $data[$part->part_key] = $part->value;
            }

            $data['t'] = $this->number($build->total_price);
            $builds[$build->build_key] = $data;
        }

        return $builds;
    }

    private function catalog(): array
    {
        $categories = DB::table('product_categories')->orderBy('display_order')->get();
        $products = DB::table('products')->orderBy('display_order')->get()->groupBy('product_category_id');
        $translations = DB::table('product_translations')->get()->groupBy('product_id');
        $variants = DB::table('product_variants')->orderBy('display_order')->get()->groupBy('product_id');
        $specifications = DB::table('product_specifications')->orderBy('display_order')->get()->groupBy('product_id');
        $images = DB::table('product_gallery_images')->orderBy('display_order')->get()->groupBy('product_id');
        $catalog = [];

        foreach ($categories as $category) {
            $items = [];

            foreach ($products->get($category->id, collect()) as $product) {
                $items[] = $this->product(
                    $product,
                    $translations->get($product->id, collect()),
                    $variants->get($product->id, collect()),
                    $specifications->get($product->id, collect()),
                    $images->get($product->id, collect()),
                );
            }

            $catalog[] = [
                'category' => $category->category_name,
                'items' => $items,
            ];
        }

        return $catalog;
    }

    private function product(
        object $product,
        Collection $translations,
        Collection $variants,
        Collection $specifications,
        Collection $images,
    ): array {
        $item = [
            'price' => $product->price === null ? '' : $this->number($product->price),
            'image' => $product->image,
        ];

        if ($product->sku !== null) {
            $item['sku'] = $product->sku;
        }

        foreach ($translations as $translation) {
            $nameKey = $translation->locale === 'en' ? 'name' : 'nameKh';
            $descriptionKey = $translation->locale === 'en' ? 'descEn' : 'descKh';

            if (! in_array($translation->locale, ['en', 'km'], true)) {
                continue;
            }

            if ($translation->name !== null) {
                $item[$nameKey] = $translation->name;
            }

            if ($translation->description !== null) {
                $item[$descriptionKey] = $translation->description;
            }
        }

        if ($product->condition !== null) {
            $item['condition'] = $product->condition;
        }

        if ($product->catalog_updated_on !== null) {
            $item['updatedAt'] = $product->catalog_updated_on;
        }

        if ($product->has_variants) {
            $item['variants'] = $this->variants($variants);
        }

        if ($product->has_specs) {
            $item['specs'] = $specifications->pluck('specification')->all();
        }

        if ($product->has_gallery) {
            $item['gallery'] = $images->pluck('image')->all();
        }

        return $item;
    }

    private function variants(Collection $rows): array
    {
        return $rows->map(function ($variant) {
            $data = [
                'sku' => $variant->sku,
                'price' => $this->number($variant->price),
            ];

            if ($variant->color !== null) {
                $data['color'] = $variant->color;
            }

            if ($variant->condition !== null) {
                $data['condition'] = $variant->condition;
            }

            return $data;
        })->all();
    }

    private function number(string|int|float $value): int|float
    {
        $number = (float) $value;

        return floor($number) === $number ? (int) $number : $number;
    }
}
