<?php

namespace App\Http\Controllers\API;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Log;

class WishlistController extends Controller
{
    /**
     * Remove item from wishlist (by id).
     */
    public function destroy($id)
    {
        // If authenticated and has relation, detach
        if (Auth::check()) {
            $user = Auth::user();
            if (method_exists($user, 'wishlist')) {
                try {
                    $user->wishlist()->detach($id);
                } catch (\Throwable $e) {
                    // ignore
                }
                // return canonical wishlist for consistency
                $resp = $user->wishlist();
                $arr = $resp instanceof \Illuminate\Database\Eloquent\Collection ? $resp->toArray() : $resp;
                return response()->json(['success' => true, 'wishlist' => $arr]);
            }

            // If user has `wishlist` attribute stored as array
            if (!empty($user->wishlist) && is_array($user->wishlist)) {
                $before = $user->wishlist;
                $new = [];
                foreach ($before as $v) {
                    $vid = null;
                    if (is_array($v) && array_key_exists('id', $v)) $vid = (string)$v['id'];
                    elseif (is_object($v) && property_exists($v, 'id')) $vid = (string)$v->id;
                    else $vid = (string)$v;
                    if ($vid !== (string)$id) $new[] = $v;
                }
                $user->wishlist = array_values($new);
                $user->save();
                return response()->json(['success' => true, 'wishlist' => $user->wishlist]);
            }
        }

        // For guest users use session
        $wish = session('wishlist', []);
        // Convert Eloquent collection to array if present
        if ($wish instanceof \Illuminate\Database\Eloquent\Collection) {
            $wish = $wish->toArray();
        }

        $newWish = [];
        if (is_array($wish)) {
            foreach ($wish as $v) {
                // determine id value
                $vid = null;
                if (is_array($v) && array_key_exists('id', $v)) {
                    $vid = (string)$v['id'];
                } elseif (is_object($v) && property_exists($v, 'id')) {
                    $vid = (string)$v->id;
                } else {
                    $vid = (string)$v;
                }
                if ($vid !== (string)$id) {
                    $newWish[] = $v;
                }
            }
            $newWish = array_values($newWish);
            session(['wishlist' => $newWish]);
        }

        // Prepare response payload: current wishlist (normalized)
        $responseWish = $newWish;
        // If we returned Eloquent collections for users earlier, convert to arrays
        if ($responseWish instanceof \Illuminate\Database\Eloquent\Collection) {
            $responseWish = $responseWish->toArray();
        }

        return response()->json(['success' => true, 'wishlist' => $responseWish]);
    }

    /**
     * Add item to wishlist (expects `product_id` in request body)
     */
    public function store(Request $request)
    {
        try {
        $productId = $request->input('product_id') ?? $request->input('id') ?? null;
        if (!$productId) {
            return response()->json(['success' => false, 'message' => 'product_id required'], 400);
        }

        // Authenticated user
        if (Auth::check()) {
            $user = Auth::user();
            if (method_exists($user, 'wishlist')) {
                try {
                    // avoid duplicate attach
                    $exists = $user->wishlist()->where('id', $productId)->exists();
                    if (!$exists) $user->wishlist()->attach($productId);
                } catch (\Throwable $e) {
                    // ignore and continue
                }
                return response()->json(['success' => true]);
            }

            // If user has `wishlist` attribute stored as array
            if (!empty($user->wishlist) && is_array($user->wishlist)) {
                $arr = $user->wishlist;
                if (!in_array($productId, $arr)) {
                    $arr[] = $productId;
                    $user->wishlist = $arr;
                    $user->save();
                }
                return response()->json(['success' => true]);
            }
        }

        // Guest users: session
        $wish = session('wishlist', []);
        if (!is_array($wish)) $wish = [];

        // Try to build a product snapshot so wishlist page has full data
        try {
            $product = \App\Models\Product::find($productId);
        } catch (\Throwable $e) {
            $product = null;
        }

        $snapshot = null;
        if ($product) {
            $snapshot = [
                'id' => $product->id,
                'title' => $product->title ?? $product->name ?? '',
                'price' => $product->price ?? 0,
                'image_url' => $product->image_url ?? $product->image ?? null,
                'stock' => $product->count ?? $product->quantity ?? $product->stock ?? null,
                'qty' => (int) ($request->input('qty') ?? 1),
            ];
        }

        // If wishlist items are scalar ids, convert to snapshot storage; avoid duplicates by id
        $exists = false;
        foreach ($wish as $w) {
            if (is_array($w) && array_key_exists('id', $w) && (string)$w['id'] === (string)$productId) { $exists = true; break; }
            if (!is_array($w) && (string)$w === (string)$productId) { $exists = true; break; }
        }

        if (!$exists) {
            if ($snapshot) {
                $wish[] = $snapshot;
            } else {
                $wish[] = $productId;
            }
            session(['wishlist' => $wish]);
        }

        // Build response wishlist as array of snapshot objects
        $responseWish = [];
        foreach ($wish as $w) {
            if (is_array($w)) {
                $responseWish[] = $w;
                continue;
            }
            // scalar id -> try to load product
            try {
                $p = \App\Models\Product::find($w);
            } catch (\Throwable $e) {
                $p = null;
            }
            if ($p) {
                $responseWish[] = [
                    'id' => $p->id,
                    'title' => $p->title ?? $p->name ?? '',
                    'price' => $p->price ?? 0,
                    'image_url' => $p->image_url ?? $p->image ?? null,
                    'stock' => $p->count ?? $p->quantity ?? $p->stock ?? null,
                    'qty' => 1,
                ];
            } else {
                $responseWish[] = $w;
            }
        }

        return response()->json(['success' => true, 'wishlist' => $responseWish]);
        } catch (\Throwable $e) {
            Log::error('WishlistController@store error: ' . $e->getMessage(), ['exception' => $e]);
            return response()->json(['success' => false, 'message' => 'server error'], 500);
        }
    }
}
