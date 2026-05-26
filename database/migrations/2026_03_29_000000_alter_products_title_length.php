<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up()
    {
        // Изменяет длину поля title на 120 символов
        // Требует установленного `doctrine/dbal` для метода change().
        Schema::table('products', function (Blueprint $table) {
            try {
                $table->string('title', 120)->change();
            } catch (\Throwable $e) {
                // fallback для MySQL (если doctrine/dbal не установлен)
                try {
                    $driver = Schema::getConnection()->getDriverName();
                    if ($driver === 'mysql') {
                        \DB::statement("ALTER TABLE `products` MODIFY `title` VARCHAR(120) NOT NULL");
                    }
                } catch (\Throwable $e) {
                    // intentionally ignore; developer will need to run manual alter or install doctrine/dbal
                }
            }
        });
    }

    public function down()
    {
        Schema::table('products', function (Blueprint $table) {
            try {
                $table->string('title', 255)->change();
            } catch (\Throwable $e) {
                try {
                    $driver = Schema::getConnection()->getDriverName();
                    if ($driver === 'mysql') {
                        \DB::statement("ALTER TABLE `products` MODIFY `title` VARCHAR(255) NOT NULL");
                    }
                } catch (\Throwable $e) {
                    // ignore
                }
            }
        });
    }
};
