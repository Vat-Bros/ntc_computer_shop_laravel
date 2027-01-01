<?php

namespace Tests\Feature;

use App\Models\StorefrontCatalog;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Inertia\Testing\AssertableInertia as Assert;
use Tests\TestCase;

class StorefrontTest extends TestCase
{
    use RefreshDatabase;

    protected $seed = true;

    public function test_the_homepage_renders_the_storefront_and_catalog_categories(): void
    {
        $storefront = StorefrontCatalog::query()->findOrFail(1);
        $payload = $storefront->payload;
        $payload['T']['km']['title'] = 'Catalog loaded from MySQL';
        $storefront->update(['payload' => $payload]);

        $this->get('/')
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page
                ->component('Storefront')
                ->where('storefrontData.T.km.title', 'Catalog loaded from MySQL')
                ->has('categories', 9));
    }
}
