<?php

namespace App\Http\Controllers\Api\Cart;

use App\Actions\Cart\AddToCartAction;
use App\Actions\Cart\ResolveCartAction;
use App\Http\Controllers\Controller;
use App\Http\Requests\AddToCartRequest;
use App\Http\Resources\CartResource;

class AddToCart extends Controller
{
    public function __construct(
        private readonly ResolveCartAction $resolveCart,
        private readonly AddToCartAction $addToCart,
    ) {
    }

    public function __invoke(AddToCartRequest $request): CartResource
    {
        $cart = $this->resolveCart->execute($request);
        $cart = $this->addToCart->execute(
            $cart,
            (int) $request->integer('productId'),
            $request->integer('variantId') ?: null,
            (int) $request->integer('quantity'),
        );

        return new CartResource($cart);
    }
}
