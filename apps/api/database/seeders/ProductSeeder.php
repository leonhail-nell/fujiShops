<?php

namespace Database\Seeders;

use App\Models\Category;
use App\Models\Product;
use Illuminate\Database\Seeder;
use Illuminate\Support\Str;

class ProductSeeder extends Seeder
{
    public function run(): void
    {
        $apparel = Category::where('slug', 'apparel')->first();
        $home = Category::where('slug', 'home')->first();
        $electronics = Category::where('slug', 'electronics')->first();
        $beauty = Category::where('slug', 'beauty')->first();

        // Mirrors apps/web/src/data/products.ts so frontend + backend share demo data.
        $seed = [
            ['name' => 'Linen Field Shirt', 'category' => $apparel, 'price' => 89, 'compare' => 110, 'stock' => 24, 'colors' => ['sand', 'indigo', 'sakura'], 'short' => 'Breathable linen, relaxed cut, washable any season.'],
            ['name' => 'Selvedge Wide Trouser', 'category' => $apparel, 'price' => 145, 'stock' => 18, 'colors' => ['indigo', 'charcoal'], 'short' => '14oz Japanese selvedge, generous through the leg.'],
            ['name' => 'Boiled Wool Cardigan', 'category' => $apparel, 'price' => 178, 'compare' => 220, 'stock' => 9, 'colors' => ['charcoal', 'forest', 'crimson'], 'short' => 'Felted wool that holds its shape — and yours.'],
            ['name' => 'Everyday Crew Tee', 'category' => $apparel, 'price' => 36, 'stock' => 80, 'colors' => ['sand', 'charcoal', 'sky'], 'short' => 'A reliable everyday tee in heavyweight cotton.'],
            ['name' => 'Stoneware Soup Bowl (Set of 4)', 'category' => $home, 'price' => 92, 'stock' => 22, 'colors' => ['forest', 'sand'], 'short' => 'Hand-thrown stoneware with a satin reactive glaze.'],
            ['name' => 'Cedar Bath Stool', 'category' => $home, 'price' => 124, 'stock' => 12, 'colors' => ['amber', 'sand'], 'short' => 'Aromatic cedar, traditional Japanese joinery.'],
            ['name' => 'Block-Printed Linen Throw', 'category' => $home, 'price' => 168, 'compare' => 198, 'stock' => 14, 'colors' => ['indigo', 'sky'], 'short' => 'Hand-blocked indigo on washed linen.'],
            ['name' => 'Soy Wax Candle — Hinoki', 'category' => $home, 'price' => 42, 'stock' => 60, 'colors' => ['forest', 'sand'], 'short' => 'Hinoki cypress, a touch of green tea, 60-hour burn.'],
            ['name' => 'Foldable Bluetooth Headphones', 'category' => $electronics, 'price' => 219, 'compare' => 269, 'stock' => 35, 'colors' => ['charcoal', 'sand'], 'short' => 'Studio-tuned drivers with 40-hour battery life.'],
            ['name' => 'Walnut Mechanical Keyboard', 'category' => $electronics, 'price' => 289, 'stock' => 8, 'colors' => ['amber', 'charcoal'], 'short' => 'Hot-swap mechanical, walnut deck, USB-C.'],
            ['name' => 'Linen-wrapped Smart Speaker', 'category' => $electronics, 'price' => 168, 'stock' => 17, 'colors' => ['sand', 'sky'], 'short' => 'Room-filling sound in a quiet, fabric-wrapped form.'],
            ['name' => 'Pocket Translator E-Ink', 'category' => $electronics, 'price' => 139, 'stock' => 26, 'colors' => ['charcoal', 'sky'], 'short' => 'Offline 12-language translation on a paper-like screen.'],
            ['name' => 'Camellia Cleansing Oil', 'category' => $beauty, 'price' => 38, 'stock' => 100, 'colors' => ['sakura', 'amber'], 'short' => 'Cold-pressed camellia oil, gentle on every skin type.'],
            ['name' => 'Yuzu Hand Soap', 'category' => $beauty, 'price' => 24, 'stock' => 140, 'colors' => ['amber', 'sakura'], 'short' => 'Bright yuzu and bergamot in a refillable bottle.'],
            ['name' => 'Konjac Sponge Duo', 'category' => $beauty, 'price' => 18, 'compare' => 24, 'stock' => 200, 'colors' => ['sakura', 'forest'], 'short' => 'Plant-based exfoliating sponges, fully compostable.'],
            ['name' => 'Cedar & Black Pepper Balm', 'category' => $beauty, 'price' => 32, 'stock' => 45, 'colors' => ['amber', 'charcoal'], 'short' => 'Solid balm fragrance, warm and grounding.'],
        ];

        foreach ($seed as $i => $row) {
            $id = $i + 1;
            $product = Product::updateOrCreate(
                ['slug' => Str::slug($row['name'])],
                [
                    'category_id' => $row['category']->id,
                    'name' => $row['name'],
                    'sku' => 'FJ-'.str_pad((string) $id, 4, '0', STR_PAD_LEFT),
                    'short_description' => $row['short'],
                    'description' => $row['short'],
                    'price' => $row['price'],
                    'compare_at_price' => $row['compare'] ?? null,
                    'stock' => $row['stock'],
                    'status' => 'active',
                ],
            );

            $product->images()->delete();
            foreach ($row['colors'] as $idx => $color) {
                $product->images()->create([
                    'path' => $color, // placeholder palette name — replace with real image URL/path
                    'alt_text' => $row['name'].' — view '.($idx + 1),
                    'sort_order' => $idx,
                    'is_primary' => $idx === 0,
                ]);
            }
        }
    }
}
