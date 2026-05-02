<?php

namespace App\Http\Controllers\Api\Checkout;

use App\Actions\Cart\ResolveCartAction;
use App\Actions\Orders\PlaceOrderAction;
use App\Http\Controllers\Controller;
use App\Http\Requests\PlaceOrderRequest;
use App\Http\Resources\OrderResource;
use App\Models\Payment;

class PlaceOrder extends Controller
{
    public function __construct(
        private readonly ResolveCartAction $resolveCart,
        private readonly PlaceOrderAction $placeOrder,
    ) {
    }

    public function __invoke(PlaceOrderRequest $request): OrderResource
    {
        $cart = $this->resolveCart->execute($request);

        $order = $this->placeOrder->execute(
            cart: $cart,
            user: $request->user(),
            shippingAddress: $request->input('shippingAddress'),
            billingAddress: $request->input('billingAddress', $request->input('shippingAddress')),
            shippingMethod: $request->input('shippingMethod'),
            couponCode: $request->input('couponCode'),
            notes: $request->input('notes'),
        );

        // TODO: Move to a CreateStripePaymentIntentAction once Stripe is wired.
        if (in_array($request->input('paymentMethod'), ['card', 'stripe'], true)) {
            Payment::create([
                'order_id' => $order->id,
                'gateway' => 'stripe',
                'gateway_transaction_id' => 'pi_test_'.uniqid(),
                'amount' => $order->total,
                'currency' => $order->currency,
                'status' => 'pending',
                'raw_response' => ['token' => $request->input('paymentToken')],
            ]);
        }

        return new OrderResource($order->load('items'));
    }
}
