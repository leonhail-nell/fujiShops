<?php

namespace App\Http\Controllers\Api\Cart;

use App\Actions\Cart\ResolveCartAction;
use App\Http\Controllers\Controller;
use App\Http\Resources\CartResource;
use Illuminate\Http\Request;

class UpdateCartItem extends Controller
{
    public function __construct(private readonly ResolveCartAction $resolveCart)
    {
    }

    public function __invoke(Request $request): CartResource
    {
        $data = $request->validate([
            'itemId' => ['required', 'integer'],
            'quantity' => ['required', 'integer', 'min:0', 'max:99'],
        ]);

        $cart = $this->resolveCart->execute($request);
        $item = $cart->items()->findOrFail($data['itemId']);

        if ($data['quantity'] === 0) {
            $item->delete();
        } else {
            $item->update(['quantity' => $data['quantity']]);
        }

        return new CartResource($cart->fresh('items.product.images', 'items.variant'));
    }
}
