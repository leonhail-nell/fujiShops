<?php

namespace App\Http\Controllers\Api\Cart;

use App\Actions\Cart\ResolveCartAction;
use App\Http\Controllers\Controller;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class RemoveCartItem extends Controller
{
    public function __construct(private readonly ResolveCartAction $resolveCart)
    {
    }

    public function __invoke(Request $request): JsonResponse
    {
        $data = $request->validate(['itemId' => ['required', 'integer']]);

        $cart = $this->resolveCart->execute($request);
        $cart->items()->where('id', $data['itemId'])->delete();

        return response()->json(['message' => 'Item removed.']);
    }
}
