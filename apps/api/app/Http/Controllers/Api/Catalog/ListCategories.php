<?php

namespace App\Http\Controllers\Api\Catalog;

use App\Http\Controllers\Controller;
use App\Http\Resources\CategoryResource;
use App\Models\Category;

class ListCategories extends Controller
{
    public function __invoke()
    {
        return CategoryResource::collection(
            Category::where('is_active', true)->orderBy('sort_order')->get(),
        );
    }
}
