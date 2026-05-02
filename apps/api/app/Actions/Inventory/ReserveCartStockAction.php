<?php

namespace App\Actions\Inventory;

use App\Models\Cart;
use App\Models\Product;
use Illuminate\Support\Facades\DB;
use RuntimeException;

class ReserveCartStockAction
{
    /**
     * Lock and decrement stock for every cart item inside a transaction so
     * concurrent checkouts can't oversell. Throws when an item is short.
     */
    public function execute(Cart $cart): void
    {
        DB::transaction(function () use ($cart) {
            foreach ($cart->items as $item) {
                $product = Product::lockForUpdate()->findOrFail($item->product_id);

                if ($product->stock < $item->quantity) {
                    throw new RuntimeException(
                        "Not enough stock for {$product->name} (have {$product->stock}, need {$item->quantity}).",
                    );
                }

                $product->decrement('stock', $item->quantity);
            }
        });
    }
}
