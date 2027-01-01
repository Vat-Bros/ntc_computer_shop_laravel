<?php

namespace Tests\Feature;

use App\Support\StorefrontCatalogData;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;
use Tests\TestCase;

class StorefrontTest extends TestCase
{
    use RefreshDatabase;

    protected $seed = true;

    public function test_the_homepage_renders_the_storefront_and_catalog_categories(): void
    {
        DB::table('storefront_translations')
            ->where('locale', 'km')
            ->where('translation_key', 'title')
            ->update(['value' => 'Catalog loaded from MySQL']);

        $response = $this->get('/');
        $response->assertOk()->assertViewIs('layouts.app');

        $appData = $response->viewData('appData');
        $this->assertSame('Catalog loaded from MySQL', $appData['storefrontData']['T']['km']['title']);
        $this->assertSame(720, $appData['storefrontData']['D']['gaming']['t']);
        $this->assertCount(9, $appData['categories']);
        $this->assertNotEmpty($appData['insertCategories']);
    }

    public function test_the_insert_screen_does_not_have_a_separate_route(): void
    {
        $this->get('/insert')->assertNotFound();
    }

    public function test_the_catalog_is_seeded_into_normalized_product_tables(): void
    {
        $product = DB::table('products')->where('sku', 'KB-001')->first();

        $this->assertNotNull($product);
        $this->assertDatabaseHas('product_categories', [
            'id' => $product->product_category_id,
            'category_name' => 'Keyboards',
        ]);
        $this->assertDatabaseHas('product_translations', [
            'product_id' => $product->id,
            'locale' => 'en',
            'name' => 'Aula Box63',
        ]);
        $this->assertDatabaseHas('product_specifications', [
            'product_id' => $product->id,
            'specification' => 'Compact layout',
        ]);
        $service = DB::table('products')->where('sku', 'SV-014')->first();
        $this->assertNull($service->price);
        $storefrontData = app(StorefrontCatalogData::class)->toArray();
        $serviceItem = collect($storefrontData['CATALOG'][8]['items'])
            ->firstWhere('sku', 'SV-014');
        $this->assertSame('', $serviceItem['price']);
        $this->assertDatabaseCount('products', 40);
        $this->assertDatabaseCount('product_variants', 8);
        $this->assertFalse(Schema::hasTable('storefront_catalogs'));
    }
}
