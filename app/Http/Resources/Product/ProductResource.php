<?php

namespace App\Http\Resources\Product;

use Illuminate\Http\Resources\Json\JsonResource;
use App\Http\Resources\Category\CategoryResource;
use App\Http\Resources\Product\ProductImageResource;

class ProductResource extends JsonResource
{
    /**
     * Transform the resource into an array.
     *
     * @param  \Illuminate\Http\Request  $request
     * @return array|\Illuminate\Contracts\Support\Arrayable|\JsonSerializable
     */
    public function toArray($request)
    {
        return [
            'id' => $this->id,
            'title' => $this->title,
            'description' => $this->description,
            'content' => $this->content,
            'image_url' => $this->imageUrl,
            'old_price' => $this->old_price,
            'created_at' => $this->created_at,
            'sold_count' => $this->sold_count ?? 0,
            'tags' => $this->whenLoaded('tags') ? $this->tags->map(function($t){ return ['id'=>$t->id,'title'=>$t->title ?? $t->name ?? '']; }) : null,
            // Append server-side computed badge (keeps frontend simple and consistent)
            'badge' => $this->badge,
            'price' => $this->price,
            'count' => $this->count,
            'is_published' => $this->is_published,
            'category' => new CategoryResource($this->category),
            'product_images' => ProductImageResource::collection($this->productImages),
        ];
    }
}
