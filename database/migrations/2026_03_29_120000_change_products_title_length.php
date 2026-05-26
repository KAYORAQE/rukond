<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

class ChangeProductsTitleLength extends Migration
{
    /**
     * Run the migrations.
     *
     * NOTE: Changing column length requires the doctrine/dbal package to be installed.
     * If you don't have it, run: composer require doctrine/dbal
     *
     * @return void
     */
    public function up()
    {
        Schema::table('products', function (Blueprint $table) {
            $table->string('title', 120)->change();
        });
    }

    /**
     * Reverse the migrations.
     *
     * @return void
     */
    public function down()
    {
        Schema::table('products', function (Blueprint $table) {
            $table->string('title', 255)->change();
        });
    }
}
