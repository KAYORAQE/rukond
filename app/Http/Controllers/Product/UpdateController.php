<?php

namespace App\Http\Controllers\Product;

use App\Http\Controllers\Controller;
use App\Http\Requests\Product\UpdateRequest;
use App\Models\Product;
use Illuminate\Support\Facades\Storage; // <-- Добавляем Storage
use Illuminate\Support\Facades\DB;

class UpdateController extends Controller
{
    /**
     * Обрабатывает запрос на обновление продукта.
     *
     * @param UpdateRequest $request
     * @param Product $product
     * @return \Illuminate\Http\RedirectResponse
     */
    public function __invoke(UpdateRequest $request, Product $product)
    {
        $data = $request->validated();
        
        // Начинаем транзакцию, чтобы обеспечить целостность данных
        DB::beginTransaction();

        try {
            // ------------------------------------------------------------------
            // 1. ОБРАБОТКА ИЗОБРАЖЕНИЯ
            // ------------------------------------------------------------------
            
            // Если в запросе есть новое изображение
            if (isset($data['preview_image'])) {
                
                // 1.1. Удаление старого изображения
                // Проверяем, существует ли старое изображение и не является ли оно пустым
                if ($product->preview_image && Storage::disk('public')->exists($product->preview_image)) {
                    
                    // Удаляем старый файл
                    Storage::disk('public')->delete($product->preview_image);
                    
                    // Логируем, чтобы увидеть результат в логах Laravel
                    \Log::info("Старое изображение продукта {$product->id} удалено: " . $product->preview_image);
                }

                // 1.2. Загрузка нового изображения
                $data['preview_image'] = Storage::disk('public')->put('/images/products', $data['preview_image']);
                
            } else {
                // Если новое изображение не загружено, но поле было в запросе (например, null), 
                // мы его удаляем из массива $data, чтобы сохранить старое значение в БД.
                unset($data['preview_image']);
            }
            
            // ------------------------------------------------------------------
            // 2. ОБРАБОТКА ДОПОЛНИТЕЛЬНЫХ ИЗОБРАЖЕНИЙ
            // ------------------------------------------------------------------
            
            // Удаление отмеченных изображений
            if (isset($data['deleted_images'])) {
                foreach ($data['deleted_images'] as $imageId) {
                    $productImage = $product->productImages()->find($imageId);
                    if ($productImage) {
                        if (Storage::disk('public')->exists($productImage->file_path)) {
                            Storage::disk('public')->delete($productImage->file_path);
                        }
                        $productImage->delete();
                    }
                }
                unset($data['deleted_images']);
            }


            // ------------------------------------------------------------------
            // 3. ОБРАБОТКА ТЕГОВ И КАТЕГОРИИ
            // ------------------------------------------------------------------
            
            // Извлекаем теги для отдельного сохранения
            $tags = $data['tags'] ?? [];
            unset($data['tags']);
                                   // Обработка дополнительных изображений

            if ($request->hasFile('product_images')) {
                $files = $request->file('product_images');
                foreach ($files as $file) {
                    if ($file && $file->isValid()) {
                        $path = Storage::disk('public')->put('/images/products', $file);
                        $product->productImages()->create(['file_path' => $path]);
                    }
                }
            }

            if (isset($data['deleted_images']) && is_array($data['deleted_images'])) {
                foreach ($data['deleted_images'] as $imageId) {
                    $productImage = $product->productImages()->find($imageId);
                    if ($productImage) {
                        Storage::disk('public')->delete($productImage->file_path);
                        $productImage->delete();
                    }
                }
            }

            unset($data['product_images'], $data['deleted_images']);
            // ------------------------------------------------------------------
            // 3. ОБНОВЛЕНИЕ МОДЕЛИ
            // ------------------------------------------------------------------
            
            $product->update($data);

            // Обновление связей "многие ко многим" (тегов)
            $product->tags()->sync($tags);

            DB::commit();

            return redirect()->route('admin.product.show', $product->id)->with('success', 'Продукт успешно обновлен!');

        } catch (\Exception $e) {
            DB::rollBack();
            // Логируем ошибку для отладки
            \Log::error("Ошибка при обновлении продукта {$product->id}: " . $e->getMessage());
            
            // При возникновении ошибки перенаправляем обратно
            return back()->withInput()->with('error', 'Произошла ошибка при обновлении продукта. Попробуйте снова.');
        }
    }
}
