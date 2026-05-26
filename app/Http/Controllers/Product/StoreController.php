<?php

namespace App\Http\Controllers\Product;

use App\Http\Controllers\Controller;
use App\Http\Requests\Product\StoreRequest;
use App\Models\Product;
use App\Models\ProductTag;
use Illuminate\Support\Facades\Storage;

class StoreController extends Controller
{
    public function __invoke(StoreRequest $request)
    {
        $data = $request->validated();

        // Сохраняем превью (если загружено)
        if ($request->hasFile('preview_image')) {
            $data['preview_image'] = $request->file('preview_image')->store('images', 'public');
        }

        // Сохраняем теги
        $tagsIds = $data['tags'] ?? [];
        unset($data['tags']);

        // Подготовим product (без product_images)
        $productImagesInput = $request->file('product_images') ?: [];
        if (isset($data['product_images'])) unset($data['product_images']);

        // Use create() to always persist the provided data (including category_id).
        // firstOrCreate could return an existing record with the same title and
        // therefore not update category_id or other fields which leads to
        // unexpected missing categories on the frontend.
        $product = Product::create($data);

        foreach ($tagsIds as $tagsId) {
            ProductTag::firstOrCreate([
                'product_id' => $product->id,
                'tag_id' => $tagsId
            ]);
        }

        // Обработка дополнительных изображений (из request->file())
        if (!empty($productImagesInput)) {
            $currentImages = $product->productImages()->count();
            foreach ($productImagesInput as $imageFile) {
                if ($currentImages >= 3) break;
                if (! $imageFile) continue;
                $filePath = $imageFile->store('images', 'public');
                $product->productImages()->create([
                    'file_path' => $filePath,
                ]);
                $currentImages++;
            }
        }

        return redirect()->route('admin.product.index');
    }
}
