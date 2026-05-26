<?php

namespace App\Http\Requests\API\Product;

use Illuminate\Foundation\Http\FormRequest;

class IndexRequest extends FormRequest
{
    public function authorize()
    {
        return true;
    }

    public function rules()
    {
        return [
            'categories' => 'nullable|array',
            'tags' => 'nullable|array',
            'prices' => 'nullable|array',
            'search' => 'nullable|string',
            'sort' => 'nullable|string',
            // page is required for pagination requests (frontend will always send page)
            'page' => 'required|integer',
        ];
    }
}
