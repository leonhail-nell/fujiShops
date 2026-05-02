<?php

namespace App\Http\Controllers\Api\Admin;

use App\Http\Controllers\Controller;
use App\Http\Resources\ProductResource;
use App\Models\Product;
use Illuminate\Http\Request;

class ListAdminProducts extends Controller
{
    public function __invoke(Request $request)
    {
        $query = Product::with(['category', 'images']);

        if ($q = $request->string('q')->toString()) {
            $query->where('name', 'like', "%{$q}%");
        }
        if ($status = $request->string('status')->toString()) {
            $query->where('status', $status);
        }

        return ProductResource::collection($query->latest()->paginate(20));
    }
}
