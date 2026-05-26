<?php

namespace App\Http\Controllers\Promo;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\Promo;

class UpdateController extends Controller
{
    public function __invoke(Request $request, Promo $promo)
    {

        $data = $request->validate([
            'code' => ['nullable','string','max:100','unique:promos,code,'.$promo->id],
            'discount_type' => ['required','in:percent,fixed'],
            'discount_value' => ['required','numeric','min:0'],
            'usage_limit' => ['nullable','integer','min:1'],
            'min_order_amount' => ['nullable','numeric','min:0'],
            'single_use_per_user' => ['nullable','boolean'],
            'expires_at' => ['nullable','date'],
            'active' => ['nullable','boolean'],
        ]);


        if (empty($data['code'])) {
            $data['code'] = $promo->code;
        }

        $data['single_use_per_user'] = $data['single_use_per_user'] ?? false;

        $promo->update($data);

        return redirect()->route('admin.promo.index');
    }
}
