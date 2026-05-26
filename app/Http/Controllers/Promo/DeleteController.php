<?php

namespace App\Http\Controllers\Promo;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\Promo;

class DeleteController extends Controller
{
    public function __invoke(Request $request, Promo $promo)
    {
        $promo->delete();
        return redirect()->route('admin.promo.index');
    }
}
