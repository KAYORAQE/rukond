<?php

namespace App\Http\Controllers\Promo;

use App\Http\Controllers\Controller;
use Inertia\Inertia;
use Illuminate\Http\Request;
use App\Models\Promo;

class IndexController extends Controller
{
    public function __invoke(Request $request)
    {
        $promos = Promo::orderBy('created_at', 'desc')->paginate(20);
        return Inertia::render('Admin/Promo/Index', [
            'promos' => $promos,
        ]);
    }
}
