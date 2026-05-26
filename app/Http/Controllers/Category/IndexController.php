<?php

namespace App\Http\Controllers\Category;

use App\Http\Controllers\Controller;
use App\Models\Category;
use Inertia\Inertia;

class IndexController extends Controller
{
    public function __invoke()
    {
        $categories = Category::all();
        return Inertia::render('Category/Index', [
            'categories' => $categories,
        ]);
    }
}
