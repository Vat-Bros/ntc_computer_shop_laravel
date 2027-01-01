<?php

namespace Tests\Feature;

use Tests\TestCase;

class StorefrontTest extends TestCase
{
    public function test_the_homepage_renders_the_storefront_and_catalog_categories(): void
    {
        $this->get('/')
            ->assertOk()
            ->assertSee('<html lang="km">', false)
            ->assertSee('id="pc"', false)
            ->assertSee('id="search-results"', false)
            ->assertSee('assets/aula-box63-1.webp')
            ->assertSee('$8');
    }
}
