<?php

namespace App\Actions\Cart;

use App\Models\Cart;
use App\Models\User;

class MergeGuestCartIntoUserCartAction
{
    /**
     * Merge a guest session cart into the authenticated user's cart on login.
     * If both carts have the same product/variant, quantities sum.
     */
    public function execute(string $sessionId, User $user): void
    {
        $guestCart = Cart::where('session_id', $sessionId)->whereNull('user_id')->first();
        if (! $guestCart) {
            return;
        }

        $userCart = Cart::firstOrCreate(['user_id' => $user->id]);

        foreach ($guestCart->items as $guestItem) {
            $existing = $userCart->items()
                ->where('product_id', $guestItem->product_id)
                ->where('variant_id', $guestItem->variant_id)
                ->first();

            if ($existing) {
                $existing->update(['quantity' => $existing->quantity + $guestItem->quantity]);
            } else {
                $userCart->items()->create($guestItem->only([
                    'product_id', 'variant_id', 'quantity', 'price_snapshot',
                ]));
            }
        }

        $guestCart->delete();
    }
}
