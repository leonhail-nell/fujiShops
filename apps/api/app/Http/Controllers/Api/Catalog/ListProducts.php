<?php

namespace App\Http\Controllers\Api\Catalog;

use App\Http\Controllers\Controller;
use App\Http\Resources\ProductResource;
use App\Models\Product;
use Illuminate\Http\Request;

class ListProducts extends Controller
{
    public function __invoke(Request $request)
    {
        $perPage = max(1, min((int) $request->integer('perPage', 12), 48));

        $query = Product::active()
            ->with(['images', 'reviews'])
            ->search($request->string('q')->toString());

        if ($categoryId = $request->integer('categoryId')) {
            $query->where('category_id', $categoryId);
        }
        if ($min = $request->float('minPrice')) {
            $query->where('price', '>=', $min);
        }
        if ($max = $request->float('maxPrice')) {
            $query->where('price', '<=', $max);
        }

        match ($request->string('sort')->toString()) {
            'price-asc' => $query->orderBy('price'),
            'price-desc' => $query->orderByDesc('price'),
            'newest' => $query->latest(),
            'rating' => $query->orderByDesc('id'), // proxy until ratings are denormalized
            default => $query->latest('id'),
        };

        return ProductResource::collection($query->paginate($perPage));
    }
}
