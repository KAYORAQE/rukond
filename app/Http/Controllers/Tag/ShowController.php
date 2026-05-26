<?php

namespace App\Http\Controllers\Tag;

use App\Http\Controllers\Controller;
use App\Models\Tag;
use Inertia\Inertia;

class ShowController extends Controller
{
    public function __invoke(Tag $tag)
    {
        return Inertia::render('Tag/Show', [
            'tag' => $tag,
        ]);
    }
}
