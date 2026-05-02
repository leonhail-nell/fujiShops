<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class UserSeeder extends Seeder
{
    public function run(): void
    {
        $admin = User::updateOrCreate(
            ['email' => 'admin@fujishops.test'],
            ['name' => 'Admin', 'password' => Hash::make('admin1234')],
        );
        $admin->syncRoles(['admin']);

        $demo = User::updateOrCreate(
            ['email' => 'demo@fujishops.test'],
            ['name' => 'Demo Customer', 'password' => Hash::make('demo1234')],
        );
        $demo->syncRoles(['customer']);
    }
}
