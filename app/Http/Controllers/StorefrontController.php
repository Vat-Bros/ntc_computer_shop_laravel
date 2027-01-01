<?php

namespace App\Http\Controllers;

use App\Support\StorefrontCatalogData;
use App\Support\StorefrontCategorySummaries;
use Illuminate\Contracts\View\View;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use RuntimeException;

class StorefrontController extends Controller
{
    public function __invoke(
        Request $request,
        StorefrontCatalogData $catalogData,
        StorefrontCategorySummaries $categorySummaries,
    ): View|JsonResponse {
        $storefrontData = $catalogData->toArray();

        if ($storefrontData['CATALOG'] === []) {
            throw new RuntimeException(
                'The storefront catalog is missing. Run "php artisan db:seed".',
            );
        }

        $appData = [
            'categories' => $categorySummaries->fromCatalog($storefrontData['CATALOG']),
            'storefrontData' => $storefrontData,
            'assetBaseUrl' => url('/'),
            'insertCategories' => DB::table('product_categories')
                ->orderBy('display_order')
                ->get(['id', 'category_name'])
                ->map(fn ($category) => [
                    'id' => $category->id,
                    'name' => $category->category_name,
                ])
                ->values(),
        ];

        if ($request->expectsJson()) {
            return response()->json($appData);
        }

        return view('layouts.app', ['appData' => $appData]);
    }
}
