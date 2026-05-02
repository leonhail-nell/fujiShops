<?php

namespace App\Http\Controllers\Api\Cart;

use App\Actions\Cart\ResolveCartAction;
use App\Http\Controllers\Controller;
use App\Http\Resources\CartResource;
use Illuminate\Http\Request;

class GetCart extends Controller
{
    public function __construct(private readonly ResolveCartAction $resolveCart)
    {
    }

    public function __invoke(Request $request): CartResource
    {
        $cart = $this->resolveCart->execute($request);
        $cart->load('items.product.images', 'items.variant');

        return new CartResource($cart);
    }
}
