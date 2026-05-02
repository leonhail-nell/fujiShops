<?php

namespace App\Actions\Orders;

use App\Actions\Checkout\CalculateOrderTotalsAction;
use App\Actions\Inventory\ReserveCartStockAction;
use App\Events\OrderPlaced;
use App\Models\Cart;
use App\Models\Order;
use App\Models\User;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Str;

class PlaceOrderAction
{
    public function __construct(
        private readonly ReserveCartStockAction $reserveStock,
        private readonly CalculateOrderTotalsAction $calculateTotals,
    ) {
    }

    /**
     * Convert a cart into an Order with snapshotted line items, locking stock
     * inside a single transaction so the operation is atomic.
     */
    public function execute(
        Cart $cart,
        ?User $user,
        array $shippingAddress,
        array $billingAddress,
        string $shippingMethod,
        ?string $couponCode = null,
        ?string $notes = null,
    ): Order {
        return DB::transaction(function () use (
            $cart,
            $user,
            $shippingAddress,
            $billingAddress,
            $shippingMethod,
            $couponCode,
            $notes,
        ) {
            $cart->load('items.product');
            $totals = $this->calculateTotals->execute($cart->subtotal(), $shippingMethod, $couponCode);

            // Lock stock first; if anything is short the transaction rolls back.
            $this->reserveStock->execute($cart);

            $order = Order::create([
                'order_number' => $this->generateOrderNumber(),
                'user_id' => $user?->id,
                'status' => 'pending',
                'subtotal' => $totals['subtotal'],
                'tax' => $totals['tax'],
                'shipping_fee' => $totals['shippingFee'],
                'discount' => $totals['discount'],
                'total' => $totals['total'],
                'currency' => 'USD',
                'shipping_address' => $shippingAddress,
                'billing_address' => $billingAddress,
                'notes' => $notes,
            ]);

            foreach ($cart->items as $item) {
                $order->items()->create([
                    'product_id' => $item->product_id,
                    'variant_id' => $item->variant_id,
                    'name_snapshot' => $item->product->name,
                    'sku_snapshot' => $item->product->sku,
                    'price' => $item->price_snapshot,
                    'quantity' => $item->quantity,
                    'subtotal' => $item->price_snapshot * $item->quantity,
                ]);
            }

            $cart->items()->delete();

            event(new OrderPlaced($order));

            return $order;
        });
    }

    private function generateOrderNumber(): string
    {
        return 'FJ-'.strtoupper(Str::random(5)).'-'.strtoupper(Str::random(4));
    }
}
