<?php

namespace App\Http\Controllers\Promo;

use App\Http\Controllers\Controller;
use Inertia\Inertia;
use Illuminate\Http\Request;

class CreateController extends Controller
{
    public function __invoke(Request $request)
    {
        return Inertia::render('Admin/Promo/Create');
    }
}
