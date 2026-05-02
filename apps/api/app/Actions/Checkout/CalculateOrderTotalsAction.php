<?php

namespace App\Actions\Checkout;

use App\Actions\Coupons\CalculateCouponDiscountAction;

class CalculateOrderTotalsAction
{
    public function __construct(
        private readonly CalculateCouponDiscountAction $couponDiscount,
    ) {
    }

    /**
     * Compute the full order totals: subtotal → discount → shipping fee → tax → total.
     * Single source of truth for the math; used by both the preview endpoint
     * and the place-order action.
     */
    public function execute(
        float $subtotal,
        string $shippingMethod,
        ?string $couponCode = null,
    ): array {
        $shippingFee = $shippingMethod === 'express'
            ? 18.00
            : ($subtotal >= 75.00 ? 0.00 : 8.50);

        $discount = $this->couponDiscount->execute($couponCode, $subtotal);
        $tax = round(($subtotal - $discount) * 0.08, 2);
        $total = max(0, $subtotal - $discount + $shippingFee + $tax);

        return [
            'subtotal' => $subtotal,
            'discount' => $discount,
            'shippingFee' => $shippingFee,
            'tax' => $tax,
            'total' => $total,
        ];
    }
}
