<?php

namespace App\Http\Controllers\Main;

use App\Http\Controllers\Controller;
use Inertia\Inertia;
use App\Models\Banner;
use App\Models\HomeCategory;
use App\Models\Testimonial;
use App\Models\Product;

class IndexController extends Controller
{
    public function __invoke()
    {
        // Load dynamic content for main page
        $banners = Banner::orderBy('sort')->get();
        $categories = HomeCategory::orderBy('sort')->get();
        $testimonials = Testimonial::orderBy('sort')->get();

        // Latest products for "New Arrivals" slider (most recent first)
        $products = Product::with(['productImages'])
            ->where('is_published', true)
            ->orderBy('created_at', 'desc')
            ->take(6)
            ->get();

        return Inertia::render('Main/Index', [
            'banners' => $banners,
            'homeCategories' => $categories,
            'testimonials' => $testimonials,
            'products' => $products,
        ]);
    }
}
