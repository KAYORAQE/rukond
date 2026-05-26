<?php

namespace App\Http\Controllers\Promo;

use App\Http\Controllers\Controller;
use Inertia\Inertia;
use Illuminate\Http\Request;
use App\Models\Promo;

class EditController extends Controller
{
    public function __invoke(Request $request, Promo $promo)
    {
        return Inertia::render('Admin/Promo/Edit', [
            'promo' => $promo,
        ]);
    }
}
