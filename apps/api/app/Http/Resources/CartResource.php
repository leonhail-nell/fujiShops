<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class CartResource extends JsonResource
{
    public function toArray(Request $request): array
    {
        return [
            'id' => $this->id,
            'items' => $this->items->map(function ($item) {
                $product = $item->product;
                $variant = $item->variant;
                $primary = $product?->images->where('is_primary', true)->first()
                    ?? $product?->images->first();

                return [
                    'id' => $item->id,
                    'productId' => $item->product_id,
                    'variantId' => $item->variant_id,
                    'name' => $product?->name,
                    'slug' => $product?->slug,
                    'priceSnapshot' => (float) $item->price_snapshot,
                    'quantity' => $item->quantity,
                    'imagePath' => $primary?->path,
                    'variantLabel' => $variant
                        ? trim(($variant->attributes['size'] ?? '').' · '.($variant->attributes['color'] ?? ''), ' ·')
                        : null,
                ];
            }),
            'subtotal' => $this->subtotal(),
            'itemCount' => $this->items->sum('quantity'),
        ];
    }
}
