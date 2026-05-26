<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

class ChangeProductsPriceToDecimal extends Migration
{
    /**
     * Run the migrations.
     *
     * Note: `->change()` requires the `doctrine/dbal` package to be installed.
     *
     * @return void
     */
    public function up()
    {
        Schema::table('products', function (Blueprint $table) {
            // Change `price` from integer to decimal(12,2) to store larger monetary values
            $table->decimal('price', 12, 2)->default(0)->change();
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
            // Revert back to integer (may truncate fractional values)
            $table->integer('price')->default(0)->change();
        });
    }
}
