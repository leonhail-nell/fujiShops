<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class OrderResource extends JsonResource
{
    public function toArray(Request $request): array
    {
        return [
            'orderNumber' => $this->order_number,
            'status' => $this->status,
            'subtotal' => (float) $this->subtotal,
            'tax' => (float) $this->tax,
            'shippingFee' => (float) $this->shipping_fee,
            'discount' => (float) $this->discount,
            'total' => (float) $this->total,
            'currency' => $this->currency,
            'shippingAddress' => $this->shipping_address,
            'billingAddress' => $this->billing_address,
            'placedAt' => $this->created_at?->toIso8601String(),
            'items' => $this->items->map(fn ($i) => [
                'productId' => $i->product_id,
                'variantId' => $i->variant_id,
                'name' => $i->name_snapshot,
                'sku' => $i->sku_snapshot,
                'quantity' => $i->quantity,
                'priceSnapshot' => (float) $i->price,
                'subtotal' => (float) $i->subtotal,
            ]),
        ];
    }
}
