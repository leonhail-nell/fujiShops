<?php

namespace App\Http\Controllers\Api\Admin;

use App\Http\Controllers\Controller;
use App\Models\Product;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class ArchiveProduct extends Controller
{
    public function __invoke(Request $request): JsonResponse
    {
        $data = $request->validate(['id' => ['required', 'integer']]);
        $product = Product::findOrFail($data['id']);
        $product->update(['status' => 'archived']);

        return response()->json(['message' => 'Product archived.']);
    }
}
