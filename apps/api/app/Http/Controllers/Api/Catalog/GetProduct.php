<?php

namespace App\Http\Controllers\Api\Catalog;

use App\Http\Controllers\Controller;
use App\Http\Resources\ProductResource;
use App\Models\Product;
use Illuminate\Http\Request;

class GetProduct extends Controller
{
    public function __invoke(Request $request)
    {
        $request->validate(['slug' => ['required', 'string']]);

        $product = Product::with(['images', 'variants', 'category', 'reviews'])
            ->where('slug', $request->string('slug')->toString())
            ->firstOrFail();

        return new ProductResource($product);
    }
}
