<?php

namespace Database\Seeders;

use App\Support\StorefrontCatalogImporter;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\File;

class StorefrontCatalogSeeder extends Seeder
{
    public function run(): void
    {
        if (DB::table('product_categories')->exists()) {
            return;
        }

        $payload = json_decode(
            File::get(resource_path('data/storefront-data.json')),
            true,
            flags: JSON_THROW_ON_ERROR,
        );

        DB::transaction(function () use ($payload) {
            app(StorefrontCatalogImporter::class)->import($payload);
        });
    }
}
