<?php

namespace App\Models;

use App\Models\Traits\Filterable;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Carbon;

class Product extends Model
{
    use Filterable;
    protected $table = 'products';
    protected $fillable = [
        'title',
        'description',
        'content',
        'preview_image',
        'price',
        'old_price',
        'count',
        'is_published',
        'category_id',
    ];
    protected $appends = ['image_url', 'badge'];
    protected $casts = [
        'price' => 'decimal:2',
        'old_price' => 'decimal:2',
        'is_published' => 'boolean',
    ];

    // Отношение с категориями
    public function category()
    {
        return $this->belongsTo(Category::class, 'category_id', 'id');
    }

    public function getImageUrlAttribute()
    {
        if (! $this->preview_image) {
            return null;
        }

        // Возвращаем относительный путь, чтобы не зависеть от APP_URL/host
        return '/storage/' . $this->preview_image;
    }


    /**
     * Вычисляемый атрибут `badge`.
     * Возвращает массив с типом и текстом бейджа, либо null.
     * Приоритет: скидка -> новинка -> хит
     * @return array|null
     */
    public function getBadgeAttribute()
    {
        // Скидка: если есть old_price > price
        $old = $this->old_price ? (float) $this->old_price : 0.0;
        $price = $this->price ? (float) $this->price : 0.0;
        if ($old > 0 && $price > 0 && $old > $price) {
            $percent = (int) round((($old - $price) / $old) * 100);
            if ($percent > 0) {
                return ['type' => 'discount', 'label' => "-{$percent}%", 'value' => $percent];
            }
        }

        // Новинка: создан в пределах последних N дней (по умолчанию 30).
        // Отсчёт берём от даты создания заказа, если контроллер установил
        // свойство `order_created_at` на модели продукта; иначе — от now().
        try {
            $created = $this->created_at ? Carbon::parse($this->created_at) : null;
            $days = config('shop.new_product_days', 30);

            // Reference date: prefer order_created_at when provided by controller/context
            $reference = null;
            if ($this->order_created_at) {
                try {
                    $reference = Carbon::parse($this->order_created_at);
                } catch (\Exception $e) {
                    $reference = now();
                }
            } else {
                $reference = now();
            }

            if ($created && $created->greaterThan($reference->copy()->subDays($days))) {
                return ['type' => 'new', 'label' => 'НОВИНКА'];
            }
        } catch (\Exception $e) {
            // игнорируем ошибки парсинга даты
        }

        // Хит: определяем по sold_count (если есть) или по тегам "Хит"/"Хит продаж"
        $sold = $this->sold_count ?? 0;
        if ($sold && (int) $sold >= 50) {
            return ['type' => 'hit', 'label' => 'ХИТ', 'value' => (int) $sold];
        }

        // fallback: если есть теги с названием содержащим 'Хит'
        if ($this->relationLoaded('tags') && is_iterable($this->tags)) {
            foreach ($this->tags as $tag) {
                $title = is_object($tag) && isset($tag->title) ? mb_strtolower($tag->title) : (is_array($tag) && isset($tag['title']) ? mb_strtolower($tag['title']) : '');
                if (strpos($title, 'хит') !== false || strpos($title, 'лучшее') !== false || strpos($title, 'популяр') !== false) {
                    return ['type' => 'hit', 'label' => 'ХИТ'];
                }
            }
        }

        return null;
    }




    // Отношение с тегами
    public function tags()
    {
        return $this->belongsToMany(Tag::class, 'product_tags', 'product_id', 'tag_id');
    }

    // Отношение с изображениями продукта
    public function productImages()
    {
        return $this->hasMany(ProductImage::class);
    }
}