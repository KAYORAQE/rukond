<?php

namespace App\Http\Controllers\Product;

use App\Http\Controllers\Controller;
use App\Models\Product;
use Inertia\Inertia;

class ShowController extends Controller
{
    /**
     * Отображает указанный продукт.
     *
     * @param Product $product
     * @return \Inertia\Response
     */
    public function __invoke(Product $product)
    {
        // ✅ ИСПРАВЛЕНИЕ: Используем load() для предварительной загрузки связей 'category' и 'tags'.
        // Это гарантирует, что связанные объекты будут доступны в пропсах Inertia.
        $product->load(['category', 'tags', 'productImages']);

        return Inertia::render('Product/Show', [
            'product' => $product,
        ]);
    }
}
