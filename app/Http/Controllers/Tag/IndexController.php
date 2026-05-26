<?php

namespace App\Http\Controllers\Tag;

use App\Http\Controllers\Controller;
use App\Models\Tag;
use Inertia\Inertia;

class IndexController extends Controller
{
    public function __invoke()
    {
        $tags = Tag::all();
        return Inertia::render('Tag/Index', [
            'tags' => $tags,
        ]);
    }
}
