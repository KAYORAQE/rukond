<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up()
    {
        if (! Schema::hasTable('home_categories')) {
            // If table missing entirely, create minimal structure
            Schema::create('home_categories', function (Blueprint $table) {
                $table->id();
                $table->string('title')->nullable();
                $table->string('subtitle')->nullable();
                $table->text('description')->nullable();
                $table->string('image')->nullable();
                $table->string('link')->nullable();
                $table->integer('sort')->default(0);
                $table->timestamps();
            });
            return;
        }

        if (! Schema::hasColumn('home_categories', 'subtitle')) {
            Schema::table('home_categories', function (Blueprint $table) {
                $table->string('subtitle')->nullable()->after('title');
            });
        }

        if (! Schema::hasColumn('home_categories', 'description')) {
            Schema::table('home_categories', function (Blueprint $table) {
                $table->text('description')->nullable()->after('subtitle');
            });
        }

        if (! Schema::hasColumn('home_categories', 'image')) {
            Schema::table('home_categories', function (Blueprint $table) {
                $table->string('image')->nullable()->after('description');
            });
        }

        if (! Schema::hasColumn('home_categories', 'link')) {
            Schema::table('home_categories', function (Blueprint $table) {
                $table->string('link')->nullable()->after('image');
            });
        }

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

        if (Schema::hasColumn('home_categories', 'link')) {
            Schema::table('home_categories', function (Blueprint $table) {
                $table->dropColumn('link');
            });
        }

        if (Schema::hasColumn('home_categories', 'image')) {
            Schema::table('home_categories', function (Blueprint $table) {
                $table->dropColumn('image');
            });
        }

        if (Schema::hasColumn('home_categories', 'description')) {
            Schema::table('home_categories', function (Blueprint $table) {
                $table->dropColumn('description');
            });
        }

        if (Schema::hasColumn('home_categories', 'subtitle')) {
            Schema::table('home_categories', function (Blueprint $table) {
                $table->dropColumn('subtitle');
            });
        }

        if (! Schema::hasTable('home_categories')) {
            Schema::dropIfExists('home_categories');
        }
    }
};
