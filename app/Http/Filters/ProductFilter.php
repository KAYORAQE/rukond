<?php

namespace App\Http\Filters;

use Illuminate\Database\Eloquent\Builder;

class ProductFilter extends AbstractFilter
{
    const CATEGORIES = 'categories';
    const PRICE = 'price';
    const TAGS = 'tags';
    const SEARCH = 'search';

    protected function getCallbacks(): array
    {
        return [
            self::CATEGORIES => [$this, 'categories'],
            self::PRICE => [$this, 'price'],
            self::TAGS => [$this, 'tags']
            ,self::SEARCH => [$this, 'search']
        ];
    }

    protected function categories(Builder $builder, $value)
    {
        $builder->whereIn('category_id', $value);
    }

    protected function price(Builder $builder, $value)
    {
        $builder->whereBetween('price', [$value['from'], $value['to']]);
    }

    protected function tags(Builder $builder, $value)
    {
        $builder->whereHas('tags', function ($b) use ($value) {
            $b->whereIn('tag_id', $value);
        });
    }

    protected function search(Builder $builder, $value)
    {
        $term = trim((string) $value);
        if ($term === '') return;

        // Split into words to allow partial matches
        $words = preg_split('/\s+/', $term);

        $builder->where(function (Builder $q) use ($term, $words) {
            // Exact-ish match
            $q->where('title', 'like', "%{$term}%");

            // Soundex comparison: helpful for simple typos or phonetic matches
            try {
                $q->orWhereRaw('SOUNDEX(title) = ?', [soundex($term)]);
            } catch (\Throwable $e) {
                // If the DB doesn't support SOUNDEX or raw fails, ignore
            }

            // Also match any individual word partially
            foreach ($words as $w) {
                $w = trim($w);
                if ($w === '') continue;
                $q->orWhere('title', 'like', "%{$w}%");
                try {
                    $q->orWhereRaw('SOUNDEX(title) = ?', [soundex($w)]);
                } catch (\Throwable $e) {}
            }
        });
    }
}