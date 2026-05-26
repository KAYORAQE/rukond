<?php

namespace App\Http\Controllers\Promo;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Illuminate\Support\Str;
use App\Models\Promo;
use Illuminate\Support\Facades\Log;

class StoreController extends Controller
{
    public function __invoke(Request $request)
    {
        $data = $request->validate([
            'code' => ['nullable','string','max:100','unique:promos,code'],
            'discount_type' => ['required','in:percent,fixed'],
            'discount_value' => ['required','numeric','min:0'],
            'usage_limit' => ['nullable','integer','min:1'],
            'min_order_amount' => ['nullable','numeric','min:0'],
            'single_use_per_user' => ['nullable','boolean'],
            'expires_at' => ['nullable','date'],
            'active' => ['nullable','boolean'],
        ]);

        if (empty($data['code'])) {
            $data['code'] = strtoupper(Str::random(8));
        }

        $data['uses_count'] = 0;
        $data['active'] = $data['active'] ?? true;
        $data['single_use_per_user'] = $data['single_use_per_user'] ?? false;


        try {
            Promo::create($data);
            return redirect()->route('admin.promo.index');
        } catch (\Exception $e) {
            Log::error('Promo store error: ' . $e->getMessage(), ['exception' => $e]);
            if ($request->wantsJson() || $request->ajax()) {
                return response()->json(['message' => 'Server error', 'error' => $e->getMessage()], 500);
            }
            return back()->with('error', 'Ошибка сервера: ' . $e->getMessage());
        }
    }
}
