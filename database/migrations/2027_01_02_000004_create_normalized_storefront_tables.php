<?php

use App\Support\StorefrontCatalogData;
use App\Support\StorefrontCatalogImporter;
use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        $legacyPayload = Schema::hasTable('storefront_catalogs')
            ? DB::table('storefront_catalogs')->where('id', 1)->value('payload')
            : null;

        $createTable = static function (string $name, Closure $definition): void {
            if (! Schema::hasTable($name)) {
                Schema::create($name, $definition);
            }
        };

        $createTable('storefront_translations', function (Blueprint $table) {
            $table->string('locale', 8);
            $table->string('translation_key');
            $table->text('value');
            $table->primary(['locale', 'translation_key']);
        });

        $createTable('pc_builds', function (Blueprint $table) {
            $table->id();
            $table->string('build_key')->unique();
            $table->decimal('total_price', 10, 2);
            $table->unsignedSmallInteger('display_order');
        });

        $createTable('pc_build_parts', function (Blueprint $table) {
            $table->id();
            $table->foreignId('pc_build_id')->constrained()->cascadeOnDelete();
            $table->string('part_key');
            $table->text('value');
            $table->unsignedSmallInteger('display_order');
            $table->unique(['pc_build_id', 'part_key']);
        });

        $createTable('product_categories', function (Blueprint $table) {
            $table->id();
            $table->string('category_key')->unique();
            $table->string('category_name');
            $table->string('name_translation_key');
            $table->string('description_translation_key');
            $table->unsignedSmallInteger('display_order');
        });

        $createTable('products', function (Blueprint $table) {
            $table->id();
            $table->foreignId('product_category_id')->constrained()->cascadeOnDelete();
            $table->string('sku')->nullable()->index();
            $table->decimal('price', 10, 2)->nullable();
            $table->string('image');
            $table->string('condition')->nullable();
            $table->date('catalog_updated_on')->nullable();
            $table->boolean('has_variants')->default(false);
            $table->boolean('has_specs')->default(false);
            $table->boolean('has_gallery')->default(false);
            $table->unsignedSmallInteger('display_order');
        });

        $createTable('product_translations', function (Blueprint $table) {
            $table->id();
            $table->foreignId('product_id')->constrained()->cascadeOnDelete();
            $table->string('locale', 8);
            $table->string('name')->nullable();
            $table->text('description')->nullable();
            $table->unique(['product_id', 'locale']);
        });

        $createTable('product_variants', function (Blueprint $table) {
            $table->id();
            $table->foreignId('product_id')->constrained()->cascadeOnDelete();
            $table->string('sku');
            $table->string('color')->nullable();
            $table->decimal('price', 10, 2);
            $table->string('condition')->nullable();
            $table->unsignedSmallInteger('display_order');
            $table->unique(['product_id', 'sku']);
        });

        $createTable('product_specifications', function (Blueprint $table) {
            $table->id();
            $table->foreignId('product_id')->constrained()->cascadeOnDelete();
            $table->text('specification');
            $table->unsignedSmallInteger('display_order');
        });

        $createTable('product_gallery_images', function (Blueprint $table) {
            $table->id();
            $table->foreignId('product_id')->constrained()->cascadeOnDelete();
            $table->string('image');
            $table->unsignedSmallInteger('display_order');
        });

        $priceColumn = collect(Schema::getColumns('products'))->firstWhere('name', 'price');

        if ($priceColumn !== null && ! $priceColumn['nullable']) {
            Schema::table('products', function (Blueprint $table) {
                $table->decimal('price', 10, 2)->nullable()->change();
            });
        }

        if ($legacyPayload !== null) {
            $payload = json_decode($legacyPayload, true, flags: JSON_THROW_ON_ERROR);

            DB::transaction(function () use ($payload) {
                app(StorefrontCatalogImporter::class)->import($payload);
            });
        }

        Schema::dropIfExists('storefront_catalogs');
    }

    public function down(): void
    {
        $payload = app(StorefrontCatalogData::class)->toArray();

        Schema::create('storefront_catalogs', function (Blueprint $table) {
            $table->id();
            $table->json('payload');
            $table->timestamps();
        });

        DB::table('storefront_catalogs')->insert([
            'id' => 1,
            'payload' => json_encode($payload, JSON_THROW_ON_ERROR),
            'created_at' => now(),
            'updated_at' => now(),
        ]);

        Schema::dropIfExists('product_gallery_images');
        Schema::dropIfExists('product_specifications');
        Schema::dropIfExists('product_variants');
        Schema::dropIfExists('product_translations');
        Schema::dropIfExists('products');
        Schema::dropIfExists('product_categories');
        Schema::dropIfExists('pc_build_parts');
        Schema::dropIfExists('pc_builds');
        Schema::dropIfExists('storefront_translations');
    }
};
