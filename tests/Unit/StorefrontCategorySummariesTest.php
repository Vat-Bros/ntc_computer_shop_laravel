<?php

namespace Tests\Unit;

use App\Support\StorefrontCategorySummaries;
use PHPUnit\Framework\TestCase;

class StorefrontCategorySummariesTest extends TestCase
{
    public function test_it_uses_the_lowest_product_or_variant_price(): void
    {
        $summaries = (new StorefrontCategorySummaries)->fromCatalog([
            [
                'items' => [
                    ['image' => 'assets/first.webp', 'price' => 20],
                    [
                        'image' => 'assets/second.webp',
                        'variants' => [
                            ['price' => 14],
                            ['price' => 18],
                        ],
                    ],
                ],
            ],
        ]);

        $this->assertSame([
            [
                'nameKey' => 'n1',
                'descriptionKey' => 'd1',
                'image' => 'assets/first.webp',
                'price' => 14.0,
            ],
        ], $summaries);
    }
}
