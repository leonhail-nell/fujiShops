<?php

namespace App\Http\Controllers\Api\Addresses;

use App\Http\Controllers\Controller;
use App\Http\Requests\StoreAddressRequest;
use App\Http\Resources\AddressResource;
use App\Models\Address;

class UpdateAddress extends Controller
{
    public function __invoke(StoreAddressRequest $request): AddressResource
    {
        $request->validate(['id' => ['required', 'integer']]);

        $address = Address::findOrFail($request->integer('id'));
        abort_if($address->user_id !== $request->user()->id, 403);

        $address->update($request->validated());

        return new AddressResource($address);
    }
}
