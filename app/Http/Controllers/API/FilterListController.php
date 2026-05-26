<?php

namespace App\Http\Controllers\API;

use App\Http\Controllers\Controller;
use App\Models\Category;
use App\Models\Product;
use App\Models\Tag;
use App\Http\Resources\Category\CategoryResource;

class FilterListController extends Controller
{
    public function __invoke()
    {
        // Categories via resource (resource exists in project)
        $categories = CategoryResource::collection(Category::all());

        // Colors: if Color model and ColorResource exist, use resource, else empty array
        $colors = [];
        if (class_exists(\App\Models\Color::class)) {
            if (class_exists(\App\Http\Resources\Color\ColorResource::class)) {
                $colors = \App\Http\Resources\Color\ColorResource::collection(\App\Models\Color::all());
            } else {
                $colors = \App\Models\Color::all();
            }
        }

        // Tags: if TagResource exists, use it, otherwise return plain tags
        if (class_exists(\App\Http\Resources\Tag\TagResource::class)) {
            $tags = \App\Http\Resources\Tag\TagResource::collection(Tag::all());
        } else {
            $tags = Tag::all();
        }

        return [
            'categories' => $categories,
            'colors' => $colors,
            'tags' => $tags,
            'price' => [
                'min' => Product::min('price'),
                'max' => Product::max('price'),
            ],
        ];
    }
}