<?php

namespace App\Http\Controllers\Category;

use App\Http\Controllers\Controller;
use App\Models\Category;
use Inertia\Inertia;

class ShowController extends Controller
{
    public function __invoke(Category $category)
    {
        return Inertia::render('Category/Show', [
            'category' => $category,
        ]);
    }
}
