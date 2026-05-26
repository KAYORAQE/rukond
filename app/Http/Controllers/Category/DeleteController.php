<?php

namespace App\Http\Controllers\Category;

use App\Http\Controllers\Controller;
use App\Models\Category;
use App\Models\Product;

class DeleteController extends Controller
{
    public function __invoke(Category $category)
    {
        // Запретим удаление категории, если в ней есть товары
        if (Product::where('category_id', $category->id)->exists()) {
            return redirect()->route('admin.category.index')
                ->with('error', 'В этой категории есть товары. Переназначьте или удалите товары перед удалением категории.');
        }

        $category->delete();

        return redirect()->route('admin.category.index')->with('success', 'Категория успешно удалена.');
    }
}
