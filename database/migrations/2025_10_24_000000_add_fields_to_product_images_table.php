<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     *
     * @return void
     */
    public function up()
    {
        Schema::table('product_images', function (Blueprint $table) {
            if (! Schema::hasColumn('product_images', 'file_path')) {
                $table->string('file_path')->nullable()->after('id');
            }
            if (! Schema::hasColumn('product_images', 'product_id')) {
                $table->foreignId('product_id')->nullable()->constrained('products')->onDelete('cascade')->after('file_path');
            }
        });
    }

    /**
     * Reverse the migrations.
     *
     * @return void
     */
    public function down()
    {
        Schema::table('product_images', function (Blueprint $table) {
            if (Schema::hasColumn('product_images', 'product_id')) {
                $table->dropForeign(['product_id']);
                $table->dropColumn('product_id');
            }
            if (Schema::hasColumn('product_images', 'file_path')) {
                $table->dropColumn('file_path');
            }
        });
    }
};
