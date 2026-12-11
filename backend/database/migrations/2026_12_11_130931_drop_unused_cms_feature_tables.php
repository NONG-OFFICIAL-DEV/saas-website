<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Solutions, Testimonials, Blog, and Documentation were never wired up
     * to the current (nx-page) frontend redesign — no public route fetches
     * any of them, only their admin CRUD screens remained, which are being
     * removed in the same change. Dropping child tables before parents.
     */
    public function up(): void
    {
        Schema::dropIfExists('documentation_article_translations');
        Schema::dropIfExists('documentation_articles');
        Schema::dropIfExists('documentation_category_translations');
        Schema::dropIfExists('documentation_categories');

        Schema::dropIfExists('blog_post_translations');
        Schema::dropIfExists('blog_posts');

        Schema::dropIfExists('testimonial_translations');
        Schema::dropIfExists('testimonials');

        Schema::dropIfExists('solution_product');
        Schema::dropIfExists('solution_translations');
        Schema::dropIfExists('solutions');
    }

    /**
     * Deliberate one-way cleanup — the models/controllers/admin UI for
     * these tables were removed in the same change, so recreating empty
     * tables here wouldn't restore anything usable.
     */
    public function down(): void
    {
        //
    }
};
