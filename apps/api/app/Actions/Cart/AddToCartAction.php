<?php

namespace App\Actions\Cart;

use App\Models\Cart;
use App\Models\Product;
use App\Models\ProductVariant;

class AddToCartAction
{
    /**
     * Add an item to the cart, or bump quantity if it already exists.
     * Snapshots the price (and variant modifier, if any) at the moment it's
     * added so future price changes don't retroactively alter the cart.
     */
    public function execute(
        Cart $cart,
        int $productId,
        ?int $variantId,
        int $quantity,
    ): Cart {
        $product = Product::findOrFail($productId);

        $price = (float) $product->price;
        if ($variantId) {
            $variant = ProductVariant::find($variantId);
            if ($variant) {
                $price += (float) $variant->price_modifier;
            }
        }

        $existing = $cart->items()
            ->where('product_id', $productId)
            ->where('variant_id', $variantId)
            ->first();

        if ($existing) {
            $existing->update(['quantity' => $existing->quantity + $quantity]);
        } else {
            $cart->items()->create([
                'product_id' => $productId,
                'variant_id' => $variantId,
                'quantity' => $quantity,
                'price_snapshot' => $price,
            ]);
        }

        return $cart->fresh('items.product.images', 'items.variant');
    }
}
