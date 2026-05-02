<?php

namespace App\Http\Controllers\Api\Checkout;

use App\Actions\Cart\ResolveCartAction;
use App\Actions\Checkout\CalculateOrderTotalsAction;
use App\Http\Controllers\Controller;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class PreviewCheckout extends Controller
{
    public function __construct(
        private readonly ResolveCartAction $resolveCart,
        private readonly CalculateOrderTotalsAction $calculateTotals,
    ) {
    }

    public function __invoke(Request $request): JsonResponse
    {
        $data = $request->validate([
            'shippingMethod' => ['required', 'in:standard,express'],
            'couponCode' => ['nullable', 'string', 'max:32'],
        ]);

        $cart = $this->resolveCart->execute($request);
        $totals = $this->calculateTotals->execute(
            $cart->subtotal(),
            $data['shippingMethod'],
            $data['couponCode'] ?? null,
        );

        return response()->json(['data' => $totals]);
    }
}
