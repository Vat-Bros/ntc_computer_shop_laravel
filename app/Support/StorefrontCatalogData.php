<?php

namespace App\Support;

use Illuminate\Support\Collection;
use Illuminate\Support\Facades\DB;

class StorefrontCatalogData
{
    public function toArray(): array
    {
        $translations = [];

        foreach (DB::table('storefront_translations')->get() as $translation) {
            $translations[$translation->locale][$translation->translation_key] = $translation->value;
        }

        $builds = [];

        foreach (DB::table('pc_builds')->orderBy('display_order')->get() as $build) {
            $parts = DB::table('pc_build_parts')
                ->where('pc_build_id', $build->id)
                ->orderBy('display_order')
                ->get();

            $data = [];

            foreach ($parts as $part) {
                $data[$part->part_key] = $part->value;
            }

            $data['t'] = $this->number($build->total_price);
            $builds[$build->build_key] = $data;
        }

        $categories = DB::table('product_categories')->orderBy('display_order')->get();
        $products = DB::table('products')->orderBy('display_order')->get()->groupBy('product_category_id');
        $productTranslations = DB::table('product_translations')->get()->groupBy('product_id');
        $variants = DB::table('product_variants')->orderBy('display_order')->get()->groupBy('product_id');
        $specifications = DB::table('product_specifications')->orderBy('display_order')->get()->groupBy('product_id');
        $images = DB::table('product_gallery_images')->orderBy('display_order')->get()->groupBy('product_id');
        $catalog = [];

        foreach ($categories as $category) {
            $items = [];

            foreach ($products->get($category->id, collect()) as $product) {
                $item = [
                    'price' => $product->price === null ? '' : $this->number($product->price),
                    'image' => $product->image,
                ];

                if ($product->sku !== null) {
                    $item['sku'] = $product->sku;
                }

                foreach ($productTranslations->get($product->id, collect()) as $translation) {
                    if ($translation->locale === 'en') {
                        if ($translation->name !== null) {
                            $item['name'] = $translation->name;
                        }

                        if ($translation->description !== null) {
                            $item['descEn'] = $translation->description;
                        }
                    } elseif ($translation->locale === 'km') {
                        if ($translation->name !== null) {
                            $item['nameKh'] = $translation->name;
                        }

                        if ($translation->description !== null) {
                            $item['descKh'] = $translation->description;
                        }
                    }
                }

                if ($product->condition !== null) {
                    $item['condition'] = $product->condition;
                }

                if ($product->catalog_updated_on !== null) {
                    $item['updatedAt'] = $product->catalog_updated_on;
                }

                if ($product->has_variants) {
                    $item['variants'] = $this->variants($variants->get($product->id, collect()));
                }

                if ($product->has_specs) {
                    $item['specs'] = $specifications->get($product->id, collect())
                        ->pluck('specification')
                        ->all();
                }

                if ($product->has_gallery) {
                    $item['gallery'] = $images->get($product->id, collect())
                        ->pluck('image')
                        ->all();
                }

                $items[] = $item;
            }

            $catalog[] = [
                'category' => $category->category_name,
                'items' => $items,
            ];
        }

        return [
            'T' => $translations,
            'D' => $builds,
            'CATALOG' => $catalog,
        ];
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
