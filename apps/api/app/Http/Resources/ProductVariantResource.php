<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class ProductVariantResource extends JsonResource
{
    public function toArray(Request $request): array
    {
        $attrs = $this->attributes ?? [];

        return [
            'id' => $this->id,
            'productId' => $this->product_id,
            'sku' => $this->sku,
            'size' => $attrs['size'] ?? null,
            'color' => $attrs['color'] ?? null,
            'priceModifier' => (float) $this->price_modifier,
            'stock' => $this->stock,
        ];
    }
}
