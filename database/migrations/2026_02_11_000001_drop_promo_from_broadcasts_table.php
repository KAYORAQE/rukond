<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up()
    {
        if (Schema::hasTable('broadcasts')) {
            if (Schema::hasColumn('broadcasts', 'promo_code') || Schema::hasColumn('broadcasts', 'promo_max_activations')) {
                Schema::table('broadcasts', function (Blueprint $table) {
                    if (Schema::hasColumn('broadcasts', 'promo_code')) {
                        $table->dropColumn('promo_code');
                    }
                    if (Schema::hasColumn('broadcasts', 'promo_max_activations')) {
                        $table->dropColumn('promo_max_activations');
                    }
                });
            }
        }
    }

    public function down()
    {
        if (Schema::hasTable('broadcasts')) {
            Schema::table('broadcasts', function (Blueprint $table) {
                if (! Schema::hasColumn('broadcasts', 'promo_code')) {
                    $table->string('promo_code')->nullable();
                }
                if (! Schema::hasColumn('broadcasts', 'promo_max_activations')) {
                    $table->integer('promo_max_activations')->default(0);
                }
            });
        }
    }
};
