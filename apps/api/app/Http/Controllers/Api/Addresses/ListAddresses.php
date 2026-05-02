<?php

namespace App\Http\Controllers\Api\Addresses;

use App\Http\Controllers\Controller;
use App\Http\Resources\AddressResource;
use Illuminate\Http\Request;

class ListAddresses extends Controller
{
    public function __invoke(Request $request)
    {
        return AddressResource::collection($request->user()->addresses);
    }
}
