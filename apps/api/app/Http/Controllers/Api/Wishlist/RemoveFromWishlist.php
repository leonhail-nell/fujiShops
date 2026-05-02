<?php

namespace App\Http\Controllers\Api\Wishlist;

use App\Http\Controllers\Controller;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class RemoveFromWishlist extends Controller
{
    public function __invoke(Request $request): JsonResponse
    {
        $data = $request->validate([
            'productId' => ['required', 'integer'],
        ]);

        $request->user()->wishlistProducts()->detach($data['productId']);

        return response()->json(['message' => 'Removed from wishlist.']);
    }
}
