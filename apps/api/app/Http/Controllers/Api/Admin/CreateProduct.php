<?php

namespace App\Http\Controllers\Api\Admin;

use App\Http\Controllers\Controller;
use App\Http\Resources\ProductResource;
use App\Models\Product;
use Illuminate\Http\Request;

class CreateProduct extends Controller
{
    public function __invoke(Request $request): ProductResource
    {
        $data = $request->validate([
            'categoryId' => ['required', 'integer', 'exists:categories,id'],
            'name' => ['required', 'string'],
            'slug' => ['required', 'string', 'unique:products,slug'],
            'sku' => ['required', 'string', 'unique:products,sku'],
            'price' => ['required', 'numeric', 'min:0'],
            'compareAtPrice' => ['nullable', 'numeric', 'min:0'],
            'stock' => ['required', 'integer', 'min:0'],
            'shortDescription' => ['nullable', 'string'],
            'description' => ['nullable', 'string'],
            'status' => ['required', 'in:active,draft,archived'],
        ]);

        $product = Product::create([
            'category_id' => $data['categoryId'],
            'name' => $data['name'],
            'slug' => $data['slug'],
            'sku' => $data['sku'],
            'price' => $data['price'],
            'compare_at_price' => $data['compareAtPrice'] ?? null,
            'stock' => $data['stock'],
            'short_description' => $data['shortDescription'] ?? null,
            'description' => $data['description'] ?? null,
            'status' => $data['status'],
        ]);

        return new ProductResource($product);
    }
}
