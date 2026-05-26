<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up()
    {
        if (!Schema::hasTable('promos')) {
            // If table missing, create it with all fields (fallback)
            Schema::create('promos', function (Blueprint $table) {
                $table->id();
                $table->string('code')->unique();
                $table->string('discount_type');
                $table->decimal('discount_value', 10, 2)->default(0);
                $table->unsignedInteger('usage_limit')->nullable();
                $table->unsignedInteger('uses_count')->default(0);
                $table->decimal('min_order_amount', 10, 2)->nullable();
                $table->boolean('single_use_per_user')->default(false);
                $table->timestamp('expires_at')->nullable();
                $table->boolean('active')->default(true);
                $table->timestamps();
            });
            return;
        }

        Schema::table('promos', function (Blueprint $table) {
            if (!Schema::hasColumn('promos', 'min_order_amount')) {
                $table->decimal('min_order_amount', 10, 2)->nullable()->after('uses_count');
            }
            if (!Schema::hasColumn('promos', 'single_use_per_user')) {
                $table->boolean('single_use_per_user')->default(false)->after('min_order_amount');
            }
        });
    }

    public function down()
    {
        if (!Schema::hasTable('promos')) return;

        Schema::table('promos', function (Blueprint $table) {
            if (Schema::hasColumn('promos', 'single_use_per_user')) {
                $table->dropColumn('single_use_per_user');
            }
            if (Schema::hasColumn('promos', 'min_order_amount')) {
                $table->dropColumn('min_order_amount');
            }
        });
    }
};
