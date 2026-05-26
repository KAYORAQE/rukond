<?php

namespace App\Http\Controllers\Product;

use App\Http\Controllers\Controller;
use App\Models\Product;
use Inertia\Inertia;

class IndexController extends Controller
{
    public function __invoke()
    {
        $products = Product::with(['category', 'productImages'])->get();
        return Inertia::render('Product/Index', [
            'products' => $products,
        ]);
    }
}