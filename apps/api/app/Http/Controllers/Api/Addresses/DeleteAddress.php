<?php

namespace App\Http\Controllers\Api\Addresses;

use App\Http\Controllers\Controller;
use App\Models\Address;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class DeleteAddress extends Controller
{
    public function __invoke(Request $request): JsonResponse
    {
        $data = $request->validate(['id' => ['required', 'integer']]);

        $address = Address::findOrFail($data['id']);
        abort_if($address->user_id !== $request->user()->id, 403);

        $address->delete();

        return response()->json(['message' => 'Address deleted.']);
    }
}
