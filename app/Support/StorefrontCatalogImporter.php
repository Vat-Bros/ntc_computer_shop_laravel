<?php

namespace App\Support;

use Illuminate\Support\Facades\DB;

class StorefrontCatalogImporter
{
    public function import(array $payload): void
    {
        foreach ($payload['T'] as $locale => $translations) {
            foreach ($translations as $key => $value) {
                DB::table('storefront_translations')->insert([
                    'locale' => $locale,
                    'translation_key' => $key,
                    'value' => $value,
                ]);
            }
        }

        $buildDisplayOrder = 0;

        foreach ($payload['D'] as $buildOrder => $keyedBuild) {
            $buildId = DB::table('pc_builds')->insertGetId([
                'build_key' => $buildOrder,
                'total_price' => $keyedBuild['t'],
                'display_order' => ++$buildDisplayOrder,
            ]);

            $partOrder = 0;

            foreach ($keyedBuild as $key => $value) {
                if ($key === 't') {
                    continue;
                }

                DB::table('pc_build_parts')->insert([
                    'pc_build_id' => $buildId,
                    'part_key' => $key,
                    'value' => $value,
                    'display_order' => ++$partOrder,
                ]);
            }
        }

        foreach ($payload['CATALOG'] as $categoryOrder => $category) {
            $categoryId = DB::table('product_categories')->insertGetId([
                'category_key' => 'category_'.($categoryOrder + 1),
                'category_name' => $category['category'],
                'name_translation_key' => 'n'.($categoryOrder + 1),
                'description_translation_key' => 'd'.($categoryOrder + 1),
                'display_order' => $categoryOrder + 1,
            ]);

            foreach ($category['items'] as $productOrder => $product) {
                $hasVariants = array_key_exists('variants', $product);
                $hasSpecs = array_key_exists('specs', $product);
                $hasGallery = array_key_exists('gallery', $product);
                $price = $product['price'] ?? null;

                $productId = DB::table('products')->insertGetId([
                    'product_category_id' => $categoryId,
                    'sku' => $product['sku'] ?? null,
                    'price' => $price === '' ? null : $price,
                    'image' => $product['image'],
                    'condition' => $product['condition'] ?? null,
                    'catalog_updated_on' => $product['updatedAt'] ?? null,
                    'has_variants' => $hasVariants,
                    'has_specs' => $hasSpecs,
                    'has_gallery' => $hasGallery,
                    'display_order' => $productOrder + 1,
                ]);

                foreach ([
                    'en' => ['name', 'descEn'],
                    'km' => ['nameKh', 'descKh'],
                ] as $locale => [$nameKey, $descriptionKey]) {
                    $name = $product[$nameKey] ?? ($locale === 'en' ? $product['name'] : null);
                    $description = $product[$descriptionKey] ?? null;

                    if ($name !== null || $description !== null) {
                        DB::table('product_translations')->insert([
                            'product_id' => $productId,
                            'locale' => $locale,
                            'name' => $name,
                            'description' => $description,
                        ]);
                    }
                }

                foreach ($product['variants'] ?? [] as $variantOrder => $variant) {
                    DB::table('product_variants')->insert([
                        'product_id' => $productId,
                        'sku' => $variant['sku'],
                        'color' => $variant['color'] ?? null,
                        'price' => $variant['price'],
                        'condition' => $variant['condition'] ?? null,
                        'display_order' => $variantOrder + 1,
                    ]);
                }

                foreach ($product['specs'] ?? [] as $specOrder => $specification) {
                    DB::table('product_specifications')->insert([
                        'product_id' => $productId,
                        'specification' => $specification,
                        'display_order' => $specOrder + 1,
                    ]);
                }

                foreach ($product['gallery'] ?? [] as $imageOrder => $image) {
                    DB::table('product_gallery_images')->insert([
                        'product_id' => $productId,
                        'image' => $image,
                        'display_order' => $imageOrder + 1,
                    ]);
                }
            }
        }
    }
}
