<?php

namespace App\Actions\Cart;

use App\Models\Cart;
use Illuminate\Http\Request;

class ResolveCartAction
{
    /**
     * Resolve the active cart for the request — authenticated user's cart, or
     * a session-based cart for guests. Creates one if none exists.
     */
    public function execute(Request $request): Cart
    {
        if ($user = $request->user()) {
            return Cart::firstOrCreate(['user_id' => $user->id]);
        }

        return Cart::firstOrCreate(['session_id' => $request->session()->getId()]);
    }
}
