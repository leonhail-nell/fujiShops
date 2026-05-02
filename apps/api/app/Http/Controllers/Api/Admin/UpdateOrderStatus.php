<?php

namespace App\Http\Controllers\Api\Admin;

use App\Http\Controllers\Controller;
use App\Http\Resources\OrderResource;
use App\Models\Order;
use Illuminate\Http\Request;

class UpdateOrderStatus extends Controller
{
    public function __invoke(Request $request): OrderResource
    {
        $data = $request->validate([
            'orderNumber' => ['required', 'string'],
            'status' => ['required', 'in:pending,paid,fulfilled,shipped,delivered,cancelled'],
        ]);

        $order = Order::where('order_number', $data['orderNumber'])->firstOrFail();
        $order->update(['status' => $data['status']]);

        return new OrderResource($order->load('items'));
    }
}
