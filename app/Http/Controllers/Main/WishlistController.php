<?php

namespace App\Http\Controllers\Main;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Illuminate\Support\Facades\Auth;
use App\Models\Product;

class WishlistController extends Controller
{
    /**
     * Display the wishlist page with products.
     */
    public function __invoke(Request $request)
    {
        $wishlist = [];

        // If user is authenticated and has a relation 'wishlist', try to load it
        if (Auth::check()) {
            $user = Auth::user();
            if (method_exists($user, 'wishlist')) {
                $wishlist = $user->wishlist()->with(['productImages','category','tags'])->get();
            } elseif (!empty($user->wishlist) && is_array($user->wishlist)) {
                $ids = $user->wishlist;
                $wishlist = Product::with(['productImages','category','tags'])->whereIn('id', $ids)->get();
            } else {
                // fallback to session
                $sess = session('wishlist', []);
                if (is_array($sess) && count($sess) && is_numeric($sess[0] ?? null)) {
                    $wishlist = Product::with(['productImages','category','tags'])->whereIn('id', $sess)->get();
                } else {
                    $wishlist = $sess;
                }
            }
        } else {
            // For guests, try session-stored wishlist (array of ids or items)
            $sess = session('wishlist', []);
            if (is_array($sess) && count($sess) && is_numeric($sess[0] ?? null)) {
                $wishlist = Product::with(['productImages','category','tags'])->whereIn('id', $sess)->get();
            } else {
                $wishlist = $sess;
            }
        }

        // Normalize wishlist items to simple snapshots so frontend always
        // receives consistent fields (including `stock`). This avoids missing
        // availability when items are Eloquent models or scalar ids.
        $response = [];
        if ($wishlist instanceof \Illuminate\Database\Eloquent\Collection) {
            foreach ($wishlist as $p) {
                $response[] = [
                    'id' => $p->id ?? null,
                    'title' => $p->title ?? $p->name ?? null,
                    'price' => $p->price ?? 0,
                    'image_url' => $p->image_url ?? $p->image ?? ($p->product_images && isset($p->product_images[0]) ? ($p->product_images[0]->image_url ?? null) : null),
                    'stock' => $p->count ?? $p->quantity ?? $p->stock ?? null,
                    'qty' => 1,
                ];
            }
        } elseif (is_array($wishlist)) {
            // Could be array of ids or already snapshot arrays
            foreach ($wishlist as $w) {
                if (is_array($w)) {
                    $response[] = [
                        'id' => $w['id'] ?? ($w['product_id'] ?? null),
                        'title' => $w['title'] ?? ($w['name'] ?? null),
                        'price' => $w['price'] ?? 0,
                        'image_url' => $w['image_url'] ?? ($w['image'] ?? null),
                        'stock' => $w['stock'] ?? ($w['count'] ?? ($w['quantity'] ?? null)),
                        'qty' => isset($w['qty']) ? (int)$w['qty'] : 1,
                    ];
                } else {
                    // scalar id: try to load product
                    try {
                        $p = \App\Models\Product::find($w);
                    } catch (\Throwable $e) {
                        $p = null;
                    }
                    if ($p) {
                        $response[] = [
                            'id' => $p->id,
                            'title' => $p->title ?? null,
                            'price' => $p->price ?? 0,
                            'image_url' => $p->image_url ?? $p->image ?? null,
                            'stock' => $p->count ?? $p->quantity ?? $p->stock ?? null,
                            'qty' => 1,
                        ];
                    }
                }
            }
        }

        return Inertia::render('Wishlist/Index', [
            'wishlist' => $response,
        ]);
    }
}
