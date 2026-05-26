<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;
use Illuminate\Support\Facades\DB;

return new class extends Migration
{
    public function up()
    {
        // Add new 'city' column, copy values from 'role', then drop 'role'
        if (! Schema::hasColumn('testimonials', 'city')) {
            Schema::table('testimonials', function (Blueprint $table) {
                $table->string('city')->nullable()->after('author');
            });
        }

        // Copy existing data from role -> city
        if (Schema::hasColumn('testimonials', 'role')) {
            DB::table('testimonials')->whereNotNull('role')->chunkById(100, function ($rows) {
                foreach ($rows as $row) {
                    DB::table('testimonials')->where('id', $row->id)->update(['city' => $row->role]);
                }
            });

            // Now drop the old 'role' column
            Schema::table('testimonials', function (Blueprint $table) {
                if (Schema::hasColumn('testimonials', 'role')) {
                    $table->dropColumn('role');
                }
            });
        }
    }

    public function down()
    {
        // Restore 'role' column and copy back from 'city', then drop 'city'
        if (! Schema::hasColumn('testimonials', 'role')) {
            Schema::table('testimonials', function (Blueprint $table) {
                $table->string('role')->nullable()->after('author');
            });
        }

        if (Schema::hasColumn('testimonials', 'city')) {
            DB::table('testimonials')->whereNotNull('city')->chunkById(100, function ($rows) {
                foreach ($rows as $row) {
                    DB::table('testimonials')->where('id', $row->id)->update(['role' => $row->city]);
                }
            });

            Schema::table('testimonials', function (Blueprint $table) {
                if (Schema::hasColumn('testimonials', 'city')) {
                    $table->dropColumn('city');
                }
            });
        }
    }
};
