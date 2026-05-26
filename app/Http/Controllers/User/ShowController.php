<?php

namespace App\Http\Controllers\User;

use App\Http\Controllers\Controller;
use App\Models\User;
use Inertia\Inertia;

class ShowController extends Controller
{
    public function __invoke(User $user)
    {
        return Inertia::render('User/Show', [
            'user' => $user,
        ]);
    }
}
