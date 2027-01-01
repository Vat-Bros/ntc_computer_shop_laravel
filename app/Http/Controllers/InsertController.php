<?php

namespace App\Http\Controllers;

use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Validation\Rule;

class InsertController extends Controller
{
    public function store(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'product_category_id' => ['required', 'integer', Rule::exists('product_categories', 'id')],
            'name_en' => ['required', 'string', 'max:255'],
            'name_km' => ['nullable', 'string', 'max:255'],
            'description_en' => ['nullable', 'string'],
            'description_km' => ['nullable', 'string'],
            'specifications' => ['nullable', 'string'],
            'sku' => ['nullable', 'string', 'max:255'],
            'price' => ['required', 'numeric', 'min:0'],
            'image' => ['required', 'image', 'mimes:jpeg,png,webp', 'max:5120'],
            'condition' => ['nullable', 'string', 'max:255'],
        ]);

        $image = $request->file('image');
        $filename = $image->hashName();
        $image->move(public_path('assets'), $filename);
        $imagePath = 'assets/'.$filename;

        DB::transaction(function () use ($validated, $imagePath) {
            $displayOrder = (int) DB::table('products')
                ->where('product_category_id', $validated['product_category_id'])
                ->max('display_order') + 1;

            $productId = DB::table('products')->insertGetId([
                'product_category_id' => $validated['product_category_id'],
                'sku' => $validated['sku'] ?: null,
                'price' => $validated['price'],
                'image' => $imagePath,
                'condition' => $validated['condition'] ?: null,
                'has_variants' => false,
                'has_specs' => trim($validated['specifications'] ?? '') !== '',
                'has_gallery' => false,
                'display_order' => $displayOrder,
            ]);

            $specifications = array_values(array_filter(
                array_map('trim', preg_split('/\R/', $validated['specifications'] ?? '') ?: []),
                fn (string $specification) => $specification !== '',
            ));

            foreach ($specifications as $specificationOrder => $specification) {
                DB::table('product_specifications')->insert([
                    'product_id' => $productId,
                    'specification' => $specification,
                    'display_order' => $specificationOrder + 1,
                ]);
            }

            if ($validated['name_en'] !== '' || $validated['description_en'] !== '') {
                DB::table('product_translations')->insert([
                    'product_id' => $productId,
                    'locale' => 'en',
                    'name' => $validated['name_en'],
                    'description' => $validated['description_en'] ?: null,
                ]);
            }

            if ($validated['name_km'] !== '' || $validated['description_km'] !== '') {
                DB::table('product_translations')->insert([
                    'product_id' => $productId,
                    'locale' => 'km',
                    'name' => $validated['name_km'] ?: null,
                    'description' => $validated['description_km'] ?: null,
                ]);
            }
        });

        return response()->json(['message' => 'Product added successfully.'], 201);
    }
}
