<?php

namespace App\Http\Controllers\Tag;

use App\Http\Controllers\Controller;
use Inertia\Inertia;

class CreateController extends Controller
{
    public function __invoke()
    {
        return Inertia::render('Tag/Create');
    }
}
