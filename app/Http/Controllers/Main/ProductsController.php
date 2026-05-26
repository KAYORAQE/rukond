<?php

namespace App\Http\Controllers\Main;

use App\Http\Controllers\Controller;
use App\Models\Product;
use Illuminate\Http\Request;
use Inertia\Inertia;

class ProductsController extends Controller
{
    public function __invoke(Request $request)
    {
        // Подгружаем продукты постранично (12 на страницу) с категориями и изображениями
        $perPage = 12;

        $query = Product::with(['category', 'productImages']);

        // Apply optional sorting from query string (e.g. ?sort=price_asc)
        $sort = $request->query('sort');
        if ($sort === 'price_asc') {
            $query = $query->orderBy('price', 'asc');
        } elseif ($sort === 'price_desc') {
            $query = $query->orderBy('price', 'desc');
        }

        $products = $query->paginate($perPage);

        // Preserve query params in pagination links so Inertia/vue navigation keeps sorting
        $products->appends($request->except('page'));

        return Inertia::render('Main/Products', [
            // Передаём пагинатор — во Vue уже есть логика, которая ожидает ресурсы с data
            'products' => $products,
        ]);
    }
}
