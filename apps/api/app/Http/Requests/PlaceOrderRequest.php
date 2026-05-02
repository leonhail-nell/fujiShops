<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class PlaceOrderRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [
            'shippingAddress' => ['required', 'array'],
            'shippingAddress.recipientName' => ['required', 'string', 'max:120'],
            'shippingAddress.phone' => ['required', 'string', 'max:32'],
            'shippingAddress.street' => ['required', 'string'],
            'shippingAddress.city' => ['required', 'string'],
            'shippingAddress.province' => ['required', 'string'],
            'shippingAddress.postalCode' => ['required', 'string'],
            'shippingAddress.country' => ['required', 'string', 'size:2'],

            'billingAddress' => ['nullable', 'array'],
            'paymentMethod' => ['required', 'in:card,paypal,stripe'],
            'paymentToken' => ['required_if:paymentMethod,card,stripe', 'string'],

            'couponCode' => ['nullable', 'string', 'max:32'],
            'shippingMethod' => ['required', 'in:standard,express'],
            'notes' => ['nullable', 'string', 'max:500'],
        ];
    }
}
