<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        if (!Schema::hasTable('orders')) return;

        Schema::table('orders', function (Blueprint $table) {
            if (!Schema::hasColumn('orders', 'promo_id')) {
                $table->unsignedBigInteger('promo_id')->nullable()->after('comment');
            }
            if (!Schema::hasColumn('orders', 'promo_code')) {
                $table->string('promo_code')->nullable()->after('promo_id');
            }
            if (!Schema::hasColumn('orders', 'discount')) {
                $table->decimal('discount', 12, 2)->nullable()->after('promo_code');
            }
        });
    }

    public function down(): void
    {
        if (!Schema::hasTable('orders')) return;

        Schema::table('orders', function (Blueprint $table) {
            if (Schema::hasColumn('orders', 'discount')) $table->dropColumn('discount');
            if (Schema::hasColumn('orders', 'promo_code')) $table->dropColumn('promo_code');
            if (Schema::hasColumn('orders', 'promo_id')) $table->dropColumn('promo_id');
        });
    }
};
