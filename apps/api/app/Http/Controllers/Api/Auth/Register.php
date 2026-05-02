<?php

namespace App\Http\Controllers\Api\Auth;

use App\Actions\Auth\RegisterUserAction;
use App\Http\Controllers\Controller;
use App\Http\Requests\RegisterRequest;
use App\Http\Resources\UserResource;
use Illuminate\Http\JsonResponse;
use Illuminate\Support\Facades\Auth;

class Register extends Controller
{
    public function __construct(private readonly RegisterUserAction $register)
    {
    }

    public function __invoke(RegisterRequest $request): JsonResponse
    {
        $user = $this->register->execute($request->validated());

        Auth::login($user);
        $request->session()->regenerate();

        return response()->json([
            'data' => new UserResource($user),
            'message' => 'Account created.',
        ], 201);
    }
}
