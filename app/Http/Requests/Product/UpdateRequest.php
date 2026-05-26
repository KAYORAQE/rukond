<?php

namespace App\Http\Requests\Product;

use Illuminate\Foundation\Http\FormRequest;

class UpdateRequest extends FormRequest
{
    public function authorize()
    {
        return true;
    }

    public function rules()
    {
        return [
            'title' => 'required|string|max:120',
            'description' => 'required|string|max:500',
            'content' => 'required|string|max:2000',
            'preview_image' => 'nullable|image|mimes:jpeg,png,jpg,webp|max:5120', // Может быть необязательным при обновлении
            'price' => 'required|numeric|between:0,9999999999.99',
            'old_price' => 'nullable|numeric|between:0,9999999999.99',
            'count' => 'required|integer|min:0|max:99999999',
            'is_published' => 'nullable|boolean',
            'category_id' => 'nullable|integer',
            'tags' => 'nullable|array',
                'product_images.*' => 'nullable|image|mimes:jpeg,png,jpg,webp|max:5120',
                'deleted_images' => 'nullable|array',
                'deleted_images.*' => 'nullable|integer',
        ];
    }
}