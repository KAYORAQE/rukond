<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up()
    {
        if (! Schema::hasColumn('home_categories', 'sort')) {
            Schema::table('home_categories', function (Blueprint $table) {
                $table->integer('sort')->default(0)->after('link');
            });
        }
    }

    public function down()
    {
        if (Schema::hasColumn('home_categories', 'sort')) {
            Schema::table('home_categories', function (Blueprint $table) {
                $table->dropColumn('sort');
            });
        }
    }
};
