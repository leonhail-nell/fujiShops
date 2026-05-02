<?php

namespace App\Http\Controllers\Api\Wishlist;

use App\Http\Controllers\Controller;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class AddToWishlist extends Controller
{
    public function __invoke(Request $request): JsonResponse
    {
        $data = $request->validate([
            'productId' => ['required', 'integer', 'exists:products,id'],
        ]);

        $request->user()->wishlistProducts()->syncWithoutDetaching([$data['productId']]);

        return response()->json(['message' => 'Added to wishlist.']);
    }
}
