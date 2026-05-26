<?php

namespace App\Http\Controllers\Tag;

use App\Http\Controllers\Controller;
use App\Models\Tag;
use App\Models\ProductTag;

class DeleteController extends Controller
{
    /**
     * @param Tag $tag Получаем модель тега через Route Model Binding
     * @return \Illuminate\Http\RedirectResponse
     */
    public function __invoke(Tag $tag)
    {
        // Запретим удаление тега, если он используется у товаров (pivot product_tags)
        if (ProductTag::where('tag_id', $tag->id)->exists()) {
            return redirect()->route('admin.tag.index')
                ->with('error', 'Этот тег используется в товарах. Удалите или отсоедините его от товаров перед удалением.');
        }

        // Удаляем тег
        $tag->delete();

        return redirect()->route('admin.tag.index')->with('success', 'Тег успешно удалён.'); 
    }
}