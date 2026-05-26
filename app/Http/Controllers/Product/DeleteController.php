<?php

namespace App\Http\Controllers\Product;

use App\Http\Controllers\Controller;
use App\Models\Product;
use Illuminate\Support\Facades\Storage;

class DeleteController extends Controller
{
    public function __invoke(Product $product)
    {
        if ($product->preview_image) {
            Storage::disk('public')->delete($product->preview_image);
        }

        $product->tags()->detach();
        $product->delete();

        return redirect()->route('admin.product.index');
    }
}
