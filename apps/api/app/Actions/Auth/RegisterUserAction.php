<?php

namespace App\Actions\Auth;

use App\Models\User;

class RegisterUserAction
{
    /**
     * Create a customer account from validated input. Hashing is handled by
     * the User model's `password` cast, so we pass the plain password.
     */
    public function execute(array $validated): User
    {
        $user = User::create([
            'name' => $validated['name'],
            'email' => $validated['email'],
            'password' => $validated['password'],
        ]);

        $user->assignRole('customer');

        return $user;
    }
}
