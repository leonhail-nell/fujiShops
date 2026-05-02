<?php

namespace App\Http\Controllers\Api\Addresses;

use App\Http\Controllers\Controller;
use App\Http\Requests\StoreAddressRequest;
use App\Http\Resources\AddressResource;

class AddAddress extends Controller
{
    public function __invoke(StoreAddressRequest $request): AddressResource
    {
        $address = $request->user()->addresses()->create($request->validated());

        return new AddressResource($address);
    }
}
