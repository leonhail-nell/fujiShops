<?php

namespace App\Http\Controllers\Api\Orders;

use App\Http\Controllers\Controller;
use App\Http\Resources\OrderResource;
use App\Models\Order;
use Illuminate\Http\Request;

class GetOrder extends Controller
{
    public function __invoke(Request $request): OrderResource
    {
        $data = $request->validate(['orderNumber' => ['required', 'string']]);

        $order = Order::where('order_number', $data['orderNumber'])
            ->with('items')
            ->firstOrFail();

        abort_if($order->user_id !== $request->user()->id, 403);

        return new OrderResource($order);
    }
}
