<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class AddressResource extends JsonResource
{
    public function toArray(Request $request): array
    {
        return [
            'id' => $this->id,
            'label' => $this->label,
            'recipientName' => $this->recipient_name,
            'phone' => $this->phone,
            'street' => $this->street,
            'city' => $this->city,
            'province' => $this->province,
            'postalCode' => $this->postal_code,
            'country' => $this->country,
            'isDefaultShipping' => $this->is_default_shipping,
            'isDefaultBilling' => $this->is_default_billing,
        ];
    }
}
