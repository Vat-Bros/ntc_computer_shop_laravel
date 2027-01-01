<?php

namespace App\Http\Controllers;

use Illuminate\Contracts\View\View;
use Illuminate\Support\Facades\File;
use UnexpectedValueException;

class StorefrontController extends Controller
{
    public function __invoke(): View
    {
        $catalog = json_decode(
            File::get(resource_path('data/storefront-data.json')),
            true,
            flags: JSON_THROW_ON_ERROR,
        )['CATALOG'];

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

        return view('storefront.index', ['categories' => $categories]);
    }
}
