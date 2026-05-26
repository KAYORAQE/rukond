<?php

namespace App\Http\Controllers\API;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;
use Illuminate\Support\Facades\Mail;
use App\Mail\OrderReceiptMail;

class OrderController extends Controller
{
    /**
     * Return list of orders as JSON.
     * Tries to use App\Models\Order if available, otherwise reads from DB tables.
     */
    public function index(Request $request)
    {
        // Prefer Eloquent model if it exists and defines relations
        if (class_exists(\App\Models\Order::class)) {
            try {
                $orders = \App\Models\Order::with(['items', 'user'])->get();
                return response()->json($orders);
            } catch (\Throwable $e) {
                // fallback to DB below
            }
        }

        // Fallback: read orders table and optionally order_items
        if (!Schema::hasTable('orders')) {
            return response()->json([], 200);
        }

        $orders = DB::table('orders')->get();

        if (Schema::hasTable('order_items')) {
            $orders = $orders->map(function ($o) {
                $items = DB::table('order_items')->where('order_id', $o->id)->get();
                $o->items = $items;
                return $o;
            });
        }

        return response()->json($orders);
    }

    /**
     * Return list of orders for the authenticated user.
     * Filters by user_id and includes product images and names.
     */
    public function userOrders(Request $request)
    {
        $userId = auth()->id();
        
        if (!$userId) {
            \Log::warning('OrderController::userOrders - unauthorized access attempt');
            return response()->json(['message' => 'Unauthorized'], 401);
        }

        // Use raw SQL to join order_items with products to get images and names
        $orders = DB::table('orders')
            ->where('orders.user_id', $userId)
            ->orderBy('orders.created_at', 'desc')
            ->get();

        // Load items for each order with product details
        $orders = $orders->map(function ($order) {
            $items = DB::table('order_items')
                ->where('order_id', $order->id)
                ->leftJoin('products', 'order_items.product_id', '=', 'products.id')
                ->leftJoin('product_images', function ($join) {
                    $join->on('products.id', '=', 'product_images.product_id')
                         ->whereRaw('product_images.id = (SELECT MIN(id) FROM product_images WHERE product_id = products.id)');
                })
                ->select(
                    'order_items.id',
                    'order_items.order_id',
                    'order_items.product_id',
                    'order_items.title',
                    'order_items.qty',
                    'order_items.price',
                    'order_items.subtotal',
                    'products.title as product_name',
                    'products.preview_image as product_preview_image',
                    'product_images.file_path as product_first_image'
                )
                ->get()
                ->map(function ($item) {
                    // Get image path - use product_first_image, fallback to preview_image
                    $imagePath = $item->product_first_image ?? $item->product_preview_image;
                    // Add /storage/ prefix if path doesn't already have it
                    if ($imagePath && !str_starts_with($imagePath, '/')) {
                        $imagePath = '/storage/' . $imagePath;
                    }
                    
                    return (object)[
                        'id' => $item->id,
                        'order_id' => $item->order_id,
                        'product_id' => $item->product_id,
                        'name' => $item->product_name ?? $item->title,
                        'image' => $imagePath,
                        'qty' => $item->qty,
                        'price' => $item->price,
                        'subtotal' => $item->subtotal
                    ];
                });

            $order->items = $items;
            return $order;
        });

        return response()->json($orders);
    }

    /**
     * Store a new order (public endpoint used by storefront).
     * Validates required fields and inserts into `orders` and `order_items` tables if present.
     */
    public function store(Request $request)
    {
        $data = $request->validate([
            'name' => ['required','string','max:255'],
            'phone' => ['required','string','max:50'],
            'email' => ['required','email','max:255'],
            'comment' => ['nullable','string','max:2000'],
            'items' => ['required','array','min:1'],
            'items.*.id' => ['required'],
            'items.*.qty' => ['required','numeric','min:1'],
            'items.*.price' => ['required','numeric','min:0'],
        ]);

        // Calculate totals if provided or derive from items
        $totals = $request->input('totals');

        if (!
            Schema::hasTable('orders')
        ) {
            return response()->json(['message' => 'Orders table not found'], 500);
        }

        DB::beginTransaction();
        try {
            $insert = [
                'name' => $data['name'],
                'phone' => $data['phone'],
                'email' => $data['email'],
                'comment' => $data['comment'] ?? null,
                'user_id' => auth()->id(),
                'created_at' => now(),
                'updated_at' => now(),
            ];
            if (is_array($totals) && isset($totals['total']) && Schema::hasColumn('orders', 'total')) {
                $insert['total'] = $totals['total'];
            }

            // Promo info (optional)
            $promo = $request->input('promo');
            if (is_array($promo) || is_object($promo)) {
                $promoArr = (array) $promo;
                if (isset($promoArr['id']) && Schema::hasColumn('orders', 'promo_id')) {
                    $insert['promo_id'] = $promoArr['id'];
                }
                if (isset($promoArr['code']) && Schema::hasColumn('orders', 'promo_code')) {
                    $insert['promo_code'] = $promoArr['code'];
                }
                if (isset($promoArr['discount']) && Schema::hasColumn('orders', 'discount')) {
                    $insert['discount'] = $promoArr['discount'];
                }
                // If totals included discount, ensure discount column reflects it
                if (is_array($totals) && isset($totals['discount']) && Schema::hasColumn('orders', 'discount')) {
                    $insert['discount'] = $totals['discount'];
                }
            } else {
                if (is_array($totals) && isset($totals['discount']) && Schema::hasColumn('orders', 'discount')) {
                    $insert['discount'] = $totals['discount'];
                }
            }

            $orderId = DB::table('orders')->insertGetId($insert);

            if (Schema::hasTable('order_items')) {
                foreach ($data['items'] as $it) {
                    DB::table('order_items')->insert([
                        'order_id' => $orderId,
                        'product_id' => $it['id'] ?? null,
                        'title' => $it['title'] ?? null,
                        'qty' => $it['qty'] ?? 1,
                        'price' => $it['price'] ?? 0,
                        'subtotal' => (isset($it['qty']) && isset($it['price'])) ? ($it['qty'] * $it['price']) : null,
                        'created_at' => now(),
                        'updated_at' => now(),
                    ]);
                }
            }

            // If promo was used, record usage in promo_uses and increment counter
            if ((isset($promoArr) && is_array($promoArr)) && isset($promoArr['id']) && Schema::hasTable('promo_uses')) {
                try {
                    DB::table('promo_uses')->insert([
                        'promo_id' => $promoArr['id'],
                        'user_id' => auth()->id() ?? null,
                        'order_id' => $orderId,
                        'created_at' => now(),
                        'updated_at' => now(),
                    ]);
                    if (Schema::hasTable('promos')) {
                        DB::table('promos')->where('id', $promoArr['id'])->increment('uses_count');
                    }
                } catch (\Throwable $e) {
                    // Не критично — логируем, но не откатываем создание заказа
                    \Log::error('Failed to record promo use', ['error' => $e->getMessage(), 'promo_id' => $promoArr['id'] ?? null, 'order_id' => $orderId]);
                }
            }

            DB::commit();

            // Попытаться отправить мини-чек на email покупателя (не критично для сохранения заказа)
            try {
                $order = DB::table('orders')->where('id', $orderId)->first();
                $items = [];
                if (Schema::hasTable('order_items')) {
                    $items = DB::table('order_items')->where('order_id', $orderId)->get();
                }
                // Используем totals из запроса если есть, иначе посчитаем сумму
                if (!is_array($totals)) {
                    $computedTotal = 0;
                    foreach ($items as $it) {
                        $computedTotal += (float) ($it->subtotal ?? (($it->price ?? 0) * ($it->qty ?? 1)));
                    }
                    $totals = ['total' => $computedTotal];
                    // Обновим поле total в таблице orders, если колонка присутствует
                    if (Schema::hasColumn('orders', 'total')) {
                        DB::table('orders')->where('id', $orderId)->update(['total' => $computedTotal]);
                    }
                }

                if (!empty($data['email'])) {
                    Mail::to($data['email'])->send(new OrderReceiptMail($order, $items, $totals));
                }
            } catch (\Throwable $e) {
                \Log::error('OrderController: failed to send order receipt email', ['error' => $e->getMessage(), 'order_id' => $orderId]);
            }

            return response()->json(['id' => $orderId], 201);
        } catch (\Throwable $e) {
            DB::rollBack();
            \Log::error('OrderController::store failed', ['exception' => $e]);
            return response()->json(['message' => 'Server error'], 500);
        }
    }

    /**
     * Destroy an order (admin).
     */
    public function destroy(Request $request, $id)
    {
        // Prefer Eloquent if available
        if (class_exists(\App\Models\Order::class)) {
            try {
                $order = \App\Models\Order::find($id);
                if (!$order) return response()->json(['message' => 'Not found'], 404);
                $order->delete();
                return response()->json(null, 204);
            } catch (\Throwable $e) {
                // fallback to DB below
            }
        }

        if (!Schema::hasTable('orders')) {
            return response()->json(['message' => 'Orders table not found'], 404);
        }

        DB::beginTransaction();
        try {
            if (Schema::hasTable('order_items')) {
                DB::table('order_items')->where('order_id', $id)->delete();
            }
            $deleted = DB::table('orders')->where('id', $id)->delete();
            DB::commit();
            if ($deleted) return response()->json(null, 204);
            return response()->json(['message' => 'Not found'], 404);
        } catch (\Throwable $e) {
            DB::rollBack();
            \Log::error('OrderController::destroy failed', ['exception' => $e, 'order_id' => $id]);
            return response()->json(['message' => 'Server error'], 500);
        }
    }
}
