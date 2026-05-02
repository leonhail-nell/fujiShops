<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class ProductResource extends JsonResource
{
    public function toArray(Request $request): array
    {
        return [
            'id' => $this->id,
            'categoryId' => $this->category_id,
            'name' => $this->name,
            'slug' => $this->slug,
            'sku' => $this->sku,
            'shortDescription' => $this->short_description,
            'description' => $this->description,
            'price' => (float) $this->price,
            'compareAtPrice' => $this->compare_at_price ? (float) $this->compare_at_price : null,
            'stock' => $this->stock,
            'status' => $this->status,
            'rating' => $this->whenLoaded('reviews', fn () => round($this->reviews->avg('rating') ?? 0, 1), 0),
            'reviewCount' => $this->whenLoaded('reviews', fn () => $this->reviews->count(), 0),
            'images' => ProductImageResource::collection($this->whenLoaded('images')),
            'variants' => ProductVariantResource::collection($this->whenLoaded('variants')),
            'category' => new CategoryResource($this->whenLoaded('category')),
        ];
    }
}
