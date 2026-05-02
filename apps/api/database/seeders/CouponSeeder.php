<?php

namespace Database\Seeders;

use App\Models\Coupon;
use Illuminate\Database\Seeder;

class CouponSeeder extends Seeder
{
    public function run(): void
    {
        Coupon::updateOrCreate(['code' => 'FUJI10'], [
            'type' => 'percentage', 'value' => 10, 'is_active' => true,
        ]);
        Coupon::updateOrCreate(['code' => 'WELCOME15'], [
            'type' => 'fixed', 'value' => 15, 'min_order_amount' => 50, 'is_active' => true,
        ]);
    }
}
