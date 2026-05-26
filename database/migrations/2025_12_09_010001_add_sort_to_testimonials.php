<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up()
    {
        if (! Schema::hasColumn('testimonials', 'sort')) {
            Schema::table('testimonials', function (Blueprint $table) {
                $table->integer('sort')->default(0)->after('avatar');
            });
        }
    }

    public function down()
    {
        if (Schema::hasColumn('testimonials', 'sort')) {
            Schema::table('testimonials', function (Blueprint $table) {
                $table->dropColumn('sort');
            });
        }
    }
};
