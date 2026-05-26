<?php

namespace App\Http\Controllers\Product;

use App\Http\Controllers\Controller;
use App\Models\Product;
use App\Models\Category;
use App\Models\Tag;
use Inertia\Inertia;

class EditController extends Controller
{
    public function __invoke(Product $product)
    {
        $tags = Tag::all();
        $categories = Category::all();
        // Загрузим связи, как в ShowController
        $product->load(['category', 'tags', 'productImages']);
        return Inertia::render('Product/Edit', [
            'product' => $product,
            'tags' => $tags,
            'categories' => $categories,
        ]);
    }
}
