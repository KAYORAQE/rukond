<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\Banner;
use App\Models\HomeCategory;
use App\Models\Testimonial;

class MainApiController extends Controller
{
    public function index()
    {
        return response()->json([
            'banners' => Banner::orderBy('sort')->get(),
            'homeCategories' => HomeCategory::orderBy('sort')->get(),
            'testimonials' => Testimonial::orderBy('sort')->get(),
            'breadcrumbs' => $this->readBreadcrumbs(),
        ]);
    }

    // Breadcrumbs: read/write a JSON file in storage so admin changes are global
    protected function breadcrumbsFilePath()
    {
        return storage_path('app/breadcrumbs.json');
    }

    protected function readBreadcrumbs()
    {
        $path = $this->breadcrumbsFilePath();
        if (! file_exists($path)) return new \stdClass();
        try {
            $raw = file_get_contents($path);
            $data = json_decode($raw, true);
            return is_array($data) ? $data : new \stdClass();
        } catch (\Exception $e) {
            return new \stdClass();
        }
    }

    public function getBreadcrumbs()
    {
        return response()->json($this->readBreadcrumbs());
    }

    public function storeBreadcrumb(Request $r)
    {
        $data = $r->validate([
            'key' => 'required|string|max:255',
            'url' => 'required|string|max:2000',
        ]);

        $path = $this->breadcrumbsFilePath();
        $current = is_file($path) ? json_decode(file_get_contents($path), true) : [];
        if (!is_array($current)) $current = [];
        $current[$data['key']] = $data['url'];
        try {
            file_put_contents($path, json_encode($current, JSON_PRETTY_PRINT | JSON_UNESCAPED_SLASHES));
            return response()->json(['ok' => true, 'breadcrumbs' => $current]);
        } catch (\Exception $e) {
            return response()->json(['error' => 'Failed to write breadcrumbs'], 500);
        }
    }

    // File upload (for images)
    public function upload(Request $r)
    {
        $validated = $r->validate([
            'file' => 'required|file|mimes:jpg,jpeg,png,webp,pdf|mimetypes:image/jpeg,image/png,image/webp,application/pdf|max:5120',
        ]);

        $file = $validated['file'];
        if (! $file->isValid()) {
            return response()->json(['error' => 'Invalid file upload'], 422);
        }

        $name = time() . '_' . preg_replace('/[^A-Za-z0-9\-_\.]/', '_', $file->getClientOriginalName());
        $publicPath = public_path('uploads');
        if (! file_exists($publicPath)) {
            mkdir($publicPath, 0755, true);
        }

        $file->move($publicPath, $name);

        $url = url('uploads/' . $name);

        return response()->json(['url' => $url]);
    }

    // Banners
    public function storeBanner(Request $r)
    {
        $data = $r->validate([
            'title' => 'nullable|string|max:255',
            'subtitle' => 'nullable|string|max:255',
            'description' => 'nullable|string',
            'image' => 'nullable|string',
            'link' => 'nullable|string',
            'button_text' => 'nullable|string|max:255',
            'sort' => 'nullable|integer',
        ]);
        $banner = Banner::create($data);
        return response()->json($banner);
    }

    public function updateBanner(Request $r, Banner $banner)
    {
        $data = $r->validate([
            'title' => 'nullable|string|max:255',
            'subtitle' => 'nullable|string|max:255',
            'description' => 'nullable|string',
            'image' => 'nullable|string',
            'link' => 'nullable|string',
            'button_text' => 'nullable|string|max:255',
            'sort' => 'nullable|integer',
        ]);
        $banner->update($data);
        return response()->json($banner);
    }

    public function destroyBanner(Banner $banner)
    {
        $banner->delete();
        return response()->json(['ok' => true]);
    }

    // Home categories
    public function storeCategory(Request $r)
    {
        // Creation of categories via API is disabled — categories are managed centrally.
        return response()->json(['error' => 'Creation of categories via API is disabled.'], 403);
    }

    public function updateCategory(Request $r, HomeCategory $category)
    {
        $data = $r->validate([
            'title' => 'nullable|string|max:255',
            'subtitle' => 'nullable|string|max:255',
            'description' => 'nullable|string',
            'image' => 'nullable|string',
            'link' => 'nullable|string',
            'sort' => 'nullable|integer',
        ]);
        $category->update($data);
        return response()->json($category);
    }

    public function destroyCategory(HomeCategory $category)
    {
        // Prevent deletion via API for protected categories
        return response()->json(['error' => 'Deletion of categories via API is disabled.'], 403);
    }

    // Testimonials
    public function storeTestimonial(Request $r)
    {
        $data = $r->validate([
            'author' => 'nullable|string|max:255',
            'city' => 'nullable|string|max:255',
            'text' => 'nullable|string',
            'avatar' => 'nullable|string',
            'sort' => 'nullable|integer',
        ]);
        $t = Testimonial::create($data);
        return response()->json($t);
    }

    public function updateTestimonial(Request $r, Testimonial $testimonial)
    {
        $data = $r->validate([
            'author' => 'nullable|string|max:255',
            'city' => 'nullable|string|max:255',
            'text' => 'nullable|string',
            'avatar' => 'nullable|string',
            'sort' => 'nullable|integer',
        ]);
        $testimonial->update($data);
        return response()->json($testimonial);
    }

    public function destroyTestimonial(Testimonial $testimonial)
    {
        $testimonial->delete();
        return response()->json(['ok' => true]);
    }
}
