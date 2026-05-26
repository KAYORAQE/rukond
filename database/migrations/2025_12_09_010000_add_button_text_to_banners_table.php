<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up()
    {
        if (!Schema::hasColumn('banners', 'button_text')) {
            Schema::table('banners', function (Blueprint $table) {
                $table->string('button_text')->nullable()->after('link');
            });
        }
    }

    public function down()
    {
        if (Schema::hasColumn('banners', 'button_text')) {
            Schema::table('banners', function (Blueprint $table) {
                $table->dropColumn('button_text');
            });
        }
    }
};
