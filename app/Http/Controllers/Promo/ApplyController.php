<?php

namespace App\Http\Controllers\Promo;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Log;
use App\Models\Promo;
use Illuminate\Support\Facades\DB;

class ApplyController extends Controller
{
    public function __invoke(Request $request)
    {
        $data = $request->validate([
            'code' => ['required','string','max:100'],
            'amount' => ['required','numeric','min:0'],
        ]);

        $code = trim($data['code']);
        $amount = (float)$data['amount'];

        try {
            $promo = Promo::whereRaw('LOWER(code) = ?', [mb_strtolower($code)])->first();
            if (!$promo) {
                return response()->json(['ok' => false, 'message' => 'Промокод не найден'], 404);
            }

            if (!$promo->active) return response()->json(['ok' => false, 'message' => 'Промокод не активен'], 422);

            if ($promo->expires_at && $promo->expires_at->lt(now())) {
                return response()->json(['ok' => false, 'message' => 'Промокод истёк'], 422);
            }

            if ($promo->usage_limit !== null && $promo->uses_count >= $promo->usage_limit) {
                return response()->json(['ok' => false, 'message' => 'Лимит использования промокода исчерпан'], 422);
            }

            if ($promo->min_order_amount !== null && $amount < (float)$promo->min_order_amount) {
                return response()->json(['ok' => false, 'message' => 'Минимальная сумма заказа для применения промокода: ' . $promo->min_order_amount], 422);
            }

            if ($promo->single_use_per_user) {
                if (!Auth::check()) {
                    return response()->json(['ok' => false, 'message' => 'Требуется авторизация для применения этого промокода'], 403);
                }
                $used = DB::table('promo_uses')->where('promo_id', $promo->id)->where('user_id', Auth::id())->exists();
                if ($used) {
                    return response()->json(['ok' => false, 'message' => 'Вы уже использовали этот промокод'], 422);
                }
            }

            // compute discount
            $discount = 0.0;
            if ($promo->discount_type === 'percent') {
                $discount = $amount * ((float)$promo->discount_value / 100.0);
            } else {
                $discount = (float)$promo->discount_value;
            }

            // do not exceed amount
            $discount = min($discount, $amount);
            $newTotal = max(0, $amount - $discount);

            return response()->json([
                'ok' => true,
                'promo' => [
                    'id' => $promo->id,
                    'code' => $promo->code,
                    'discount_type' => $promo->discount_type,
                    'discount_value' => $promo->discount_value,
                ],
                'discount' => round($discount,2),
                'total' => round($newTotal,2),
            ]);
        } catch (\Exception $e) {
            Log::error('Promo apply error: ' . $e->getMessage(), ['exception' => $e]);
            return response()->json(['ok' => false, 'message' => 'Серверная ошибка'], 500);
        }
    }
}
