<?php

namespace App\Actions\Coupons;

use App\Models\Coupon;

class CalculateCouponDiscountAction
{
    /**
     * Returns the discount amount for a coupon code applied to a subtotal,
     * or 0 if the code is invalid/expired/below the minimum order amount.
     */
    public function execute(?string $code, float $subtotal): float
    {
        if (! $code) {
            return 0;
        }

        $coupon = Coupon::where('code', strtoupper(trim($code)))->first();
        if (! $coupon || ! $coupon->isUsable($subtotal)) {
            return 0;
        }

        return $coupon->discountFor($subtotal);
    }
}
