<?php

namespace App\Http\Controllers\Api\Admin;

use App\Http\Controllers\Controller;
use App\Http\Resources\ProductResource;
use App\Models\Product;
use Illuminate\Http\Request;

class UpdateProduct extends Controller
{
    public function __invoke(Request $request): ProductResource
    {
        $data = $request->validate([
            'id' => ['required', 'integer'],
            'name' => ['sometimes', 'string'],
            'price' => ['sometimes', 'numeric', 'min:0'],
            'stock' => ['sometimes', 'integer', 'min:0'],
            'status' => ['sometimes', 'in:active,draft,archived'],
        ]);

        $product = Product::findOrFail($data['id']);
        unset($data['id']);
        $product->update($data);

        return new ProductResource($product);
    }
}
