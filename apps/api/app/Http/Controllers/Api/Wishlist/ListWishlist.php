<?php

namespace App\Http\Controllers\Api\Wishlist;

use App\Http\Controllers\Controller;
use App\Http\Resources\ProductResource;
use Illuminate\Http\Request;

class ListWishlist extends Controller
{
    public function __invoke(Request $request)
    {
        return ProductResource::collection(
            $request->user()->wishlistProducts()->with('images')->get(),
        );
    }
}
