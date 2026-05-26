<?php

namespace App\Http\Controllers\Category;

use App\Http\Controllers\Controller;
use Inertia\Inertia;

class CreateController extends Controller
{
    public function __invoke()
    {
        return Inertia::render('Category/Create');
    }
}
