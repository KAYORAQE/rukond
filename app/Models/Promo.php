<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Carbon\Carbon;

class Promo extends Model
{
    use HasFactory;

    protected $fillable = [
        'code',
        'discount_type',
        'discount_value',
        'usage_limit',
        'uses_count',
        'min_order_amount',
        'single_use_per_user',
        'expires_at',
        'active',
    ];

    protected $casts = [
        'expires_at' => 'datetime',
        'active' => 'boolean',
        'single_use_per_user' => 'boolean',
        'min_order_amount' => 'decimal:2',
    ];

    public function isValid(): bool
    {
        if (!$this->active) return false;
        if ($this->expires_at && $this->expires_at->lt(Carbon::now())) return false;
        if ($this->usage_limit !== null && $this->uses_count >= $this->usage_limit) return false;
        return true;
    }

    public function isApplicableToAmount(float $amount): bool
    {
        if ($this->min_order_amount === null) return true;
        return $amount >= (float)$this->min_order_amount;
    }

    public function incrementUses(): void
    {
        $this->uses_count = $this->uses_count + 1;
        $this->save();
    }
}
