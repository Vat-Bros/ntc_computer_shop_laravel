<?php

namespace App\Http\Controllers;

use App\Models\StorefrontCatalog;
use Inertia\Inertia;
use Inertia\Response;
use RuntimeException;
use UnexpectedValueException;

class StorefrontController extends Controller
{
    public function __invoke(): Response
    {
        $storefrontData = StorefrontCatalog::query()->find(1)?->payload;

        if ($storefrontData === null) {
            throw new RuntimeException(
                'The storefront catalog is missing. Run "php artisan db:seed --class=StorefrontCatalogSeeder".',
            );
        }

        $catalog = $storefrontData['CATALOG'];

        $categories = [];

        foreach ($catalog as $index => $category) {
            $prices = [];

            foreach ($category['items'] as $product) {
                foreach ($product['variants'] ?? [$product] as $offer) {
                    if (isset($offer['price']) && is_numeric($offer['price'])) {
                        $price = (float) $offer['price'];

                        if (is_finite($price) && $price >= 0) {
                            $prices[] = $price;
                        }
                    }
                }
            }

            if ($prices === []) {
                throw new UnexpectedValueException("Category {$index} has no valid product prices.");
            }

            $categories[] = [
                'nameKey' => 'n'.($index + 1),
                'descriptionKey' => 'd'.($index + 1),
                'image' => $category['items'][0]['image'],
                'price' => min($prices),
            ];
        }

        return Inertia::render('Storefront', [
            'categories' => $categories,
            'storefrontData' => $storefrontData,
        ]);
    }
}
