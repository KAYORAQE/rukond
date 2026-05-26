<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use Inertia\Inertia;
use App\Models\Banner;
use App\Models\HomeCategory;
use App\Models\Testimonial;

class MainController extends Controller
{
    public function __invoke()
    {
        $banners = Banner::orderBy('sort')->get();
        $categories = HomeCategory::orderBy('sort')->get();
        $testimonials = Testimonial::orderBy('sort')->get();

        return Inertia::render('Admin/Main', [
            'banners' => $banners,
            'homeCategories' => $categories,
            'testimonials' => $testimonials,
        ]);
    }
}
