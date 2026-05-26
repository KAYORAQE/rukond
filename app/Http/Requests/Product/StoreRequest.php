<?php

namespace App\Http\Requests\Product;

use Illuminate\Foundation\Http\FormRequest;

class StoreRequest extends FormRequest
{
    /**
     * Determine if the user is authorized to make this request.
     *
     * @return bool
     */
    public function authorize()
    {
        return true;
    }

    /**
     * Get the validation rules that apply to the request.
     *
     * @return array
     */
    public function rules()
    {
        return [
            'title' => 'required|string|max:120',
            'description' => 'required|string|max:500',
            'content' => 'required|string|max:2000',
            'preview_image' => 'required|image|mimes:jpeg,png,jpg,webp|max:5120',
            'price' => 'required|numeric|between:0,9999999999.99',
            'old_price' => 'nullable|numeric|between:0,9999999999.99',
            'count' => 'required|integer|min:0|max:99999999',
            'is_published' => 'nullable',
            'category_id' => 'nullable',
            'tags' => 'nullable|array',
            'product_images' => 'nullable|array',
            'product_images.*' => 'nullable|image|mimes:jpeg,png,jpg,webp|max:5120',
        ];
    }
}