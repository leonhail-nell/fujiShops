<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class StoreAddressRequest extends FormRequest
{
    public function authorize(): bool
    {
        return $this->user() !== null;
    }

    public function rules(): array
    {
        return [
            'label' => ['nullable', 'string', 'max:64'],
            'recipientName' => ['required', 'string', 'max:120'],
            'phone' => ['required', 'string', 'max:32'],
            'street' => ['required', 'string', 'max:255'],
            'city' => ['required', 'string', 'max:120'],
            'province' => ['required', 'string', 'max:64'],
            'postalCode' => ['required', 'string', 'max:16'],
            'country' => ['required', 'string', 'size:2'],
            'isDefaultShipping' => ['sometimes', 'boolean'],
            'isDefaultBilling' => ['sometimes', 'boolean'],
        ];
    }

    /** Map camelCase request keys to snake_case columns. */
    public function validated($key = null, $default = null): array
    {
        $data = parent::validated($key, $default);

        return [
            'label' => $data['label'] ?? null,
            'recipient_name' => $data['recipientName'],
            'phone' => $data['phone'],
            'street' => $data['street'],
            'city' => $data['city'],
            'province' => $data['province'],
            'postal_code' => $data['postalCode'],
            'country' => $data['country'],
            'is_default_shipping' => $data['isDefaultShipping'] ?? false,
            'is_default_billing' => $data['isDefaultBilling'] ?? false,
        ];
    }
}
