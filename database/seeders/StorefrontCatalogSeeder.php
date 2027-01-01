<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\File;

class StorefrontCatalogSeeder extends Seeder
{
    public function run(): void
    {
        $payload = json_decode(
            File::get(resource_path('data/storefront-data.json')),
            true,
            flags: JSON_THROW_ON_ERROR,
        );

        DB::table('storefront_catalogs')->insertOrIgnore([
            'id' => 1,
            'payload' => json_encode($payload, JSON_THROW_ON_ERROR),
            'created_at' => now(),
            'updated_at' => now(),
        ]);
    }
}
