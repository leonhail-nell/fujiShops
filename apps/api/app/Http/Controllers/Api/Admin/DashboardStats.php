<?php

namespace App\Http\Controllers\Api\Admin;

use App\Http\Controllers\Controller;
use App\Models\Order;
use App\Models\Product;
use App\Models\User;
use Illuminate\Http\JsonResponse;

class DashboardStats extends Controller
{
    public function __invoke(): JsonResponse
    {
        $thirtyDaysAgo = now()->subDays(30);

        return response()->json([
            'data' => [
                'revenue30d' => (float) Order::where('created_at', '>=', $thirtyDaysAgo)
                    ->whereIn('status', ['paid', 'fulfilled', 'shipped', 'delivered'])
                    ->sum('total'),
                'orders30d' => Order::where('created_at', '>=', $thirtyDaysAgo)->count(),
                'customers' => User::role('customer')->count(),
                'lowStock' => Product::where('stock', '<', 15)->count(),
                'topProducts' => Product::withCount('reviews')
                    ->orderByDesc('reviews_count')
                    ->limit(5)
                    ->get(['id', 'name', 'sku', 'price', 'stock']),
            ],
        ]);
    }
}
