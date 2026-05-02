<?php

namespace App\Http\Controllers\Api\Admin;

use App\Http\Controllers\Controller;
use App\Http\Resources\OrderResource;
use App\Models\Order;
use Illuminate\Http\Request;

class ListAdminOrders extends Controller
{
    public function __invoke(Request $request)
    {
        $query = Order::with('items')->latest();

        if ($status = $request->string('status')->toString()) {
            $query->where('status', $status);
        }

        return OrderResource::collection($query->paginate(20));
    }
}
