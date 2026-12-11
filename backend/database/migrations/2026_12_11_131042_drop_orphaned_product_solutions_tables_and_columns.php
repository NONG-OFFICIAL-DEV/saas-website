<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * `product_solutions` / `product_solution_translations` and the
     * `solutions_*` columns on `product_translations` are leftover from an
     * abandoned "per-product solutions" feature — their migration files
     * were already deleted from disk at some point without a down-cleanup,
     * so the tables/columns kept existing with zero model or code anywhere
     * referencing them. Dropping them now that they've been identified.
     */
    public function up(): void
    {
        Schema::dropIfExists('product_solution_translations');
        Schema::dropIfExists('product_solutions');

        Schema::table('product_translations', function (Blueprint $table) {
            $table->dropColumn(['solutions_tag', 'solutions_title', 'solutions_description']);
        });
    }

    /**
     * Deliberate one-way cleanup — no code ever read these, so there's
     * nothing to restore.
     */
    public function down(): void
    {
        //
    }
};
