<?php

namespace App\Http\Controllers\API\Product;

use App\Http\Controllers\Controller;
use App\Http\Filters\ProductFilter;
use App\Http\Requests\API\Product\IndexRequest;
use App\Http\Resources\Product\ProductResource;
use App\Http\Resources\Category\CategoryResource;
use App\Http\Resources\Tag\TagResource;
use App\Models\Category;
use App\Models\Tag;
use App\Models\Product;

class IndexController extends Controller
{
    public function __invoke(IndexRequest $request)
    {
        $data = $request->validated();

        // Transform incoming 'prices' => ['min','max'] into ProductFilter expected format
        if (!empty($data['prices']) && is_array($data['prices']) && count($data['prices']) >= 2) {
            $min = $data['prices'][0];
            $max = $data['prices'][1];

            // normalize to numeric values
            $min = is_numeric($min) ? (float) $min : 0;
            $max = is_numeric($max) ? (float) $max : 0;

            $data['price'] = ['from' => $min, 'to' => $max];
            unset($data['prices']);
        }

        // Remove empty values
        $queryParams = array_filter($data, function ($v) {
            return $v !== null && $v !== '' && $v !== [];
        });

        $filter = app()->make(ProductFilter::class, ['queryParams' => $queryParams]);

    // Use pagination. Frontend will always send 'page' in the request.
    $perPage = 12; // default items per page (adjustable)
    $page = isset($queryParams['page']) ? (int)$queryParams['page'] : 1;

    // Apply sorting if requested (frontend uses 'sort' like 'price_asc'|'price_desc')
    // Eager load relations used by ProductResource and badge logic
    $query = Product::with(['category', 'productImages', 'tags'])->filter($filter);
    if (!empty($queryParams['sort'])) {
        switch ($queryParams['sort']) {
            case 'price_asc':
                $query = $query->orderBy('price', 'asc');
                break;
            case 'price_desc':
                $query = $query->orderBy('price', 'desc');
                break;
            default:
                // unknown sort — leave default ordering
                break;
        }
    }

    $productsPaginator = $query->paginate($perPage, ['*'], 'page', $page);

    // Preserve query params in pagination links so frontend page navigation keeps filters/sort
    $productsPaginator->appends($queryParams);

    // Wrap items with resource and keep paginator meta/links
    $products = ProductResource::collection($productsPaginator->items());

        // Prepare filter lists (categories, tags, price range)
        $categories = CategoryResource::collection(Category::all());

        if (class_exists(\App\Http\Resources\Tag\TagResource::class)) {
            $tags = TagResource::collection(Tag::all());
        } else {
            $tags = Tag::all();
        }

        $price = [
            'min' => Product::min('price'),
            'max' => Product::max('price'),
        ];

        return response()->json([
            'products' => $products,
            'meta' => [
                'current_page' => $productsPaginator->currentPage(),
                'last_page' => $productsPaginator->lastPage(),
                'per_page' => $productsPaginator->perPage(),
                'total' => $productsPaginator->total(),
                // Laravel paginator provides links() but we'll craft simplified links array
                'links' => collect($productsPaginator->linkCollection() ?? [])->map(function ($l) {
                    return $l;
                })->toArray(),
            ],
            'filters' => [
                'categories' => $categories,
                'tags' => $tags,
                'price' => $price,
            ],
            'applied' => $queryParams,
        ]);
    }
}
