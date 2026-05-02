<?php

namespace Database\Seeders;

use App\Models\Category;
use Illuminate\Database\Seeder;

class CategorySeeder extends Seeder
{
    public function run(): void
    {
        $categories = [
            ['name' => 'Apparel', 'slug' => 'apparel', 'description' => 'Quietly considered everyday clothing.', 'sort_order' => 1],
            ['name' => 'Home & Living', 'slug' => 'home', 'description' => 'Objects to live with, made to last.', 'sort_order' => 2],
            ['name' => 'Electronics', 'slug' => 'electronics', 'description' => 'Tools designed without the noise.', 'sort_order' => 3],
            ['name' => 'Beauty & Care', 'slug' => 'beauty', 'description' => 'Honest formulas, recyclable packaging.', 'sort_order' => 4],
        ];

        foreach ($categories as $c) {
            Category::firstOrCreate(['slug' => $c['slug']], $c + ['is_active' => true]);
        }
    }
}
