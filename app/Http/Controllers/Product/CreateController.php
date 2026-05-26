<?php

namespace App\Http\Controllers\Product;

use App\Http\Controllers\Controller;
use App\Models\Tag;
use App\Models\Category;
use Inertia\Inertia;

class CreateController extends Controller
{
    public function __invoke()
    {
        $tags = Tag::all();
        $categories = Category::all();
        return Inertia::render('Product/Create', [
            'tags' => $tags,
            'categories' => $categories,
        ]);
    }
}
