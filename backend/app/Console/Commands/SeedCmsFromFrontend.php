<?php

namespace App\Console\Commands;

use App\Models\Product;
use App\Models\SiteContentBlock;
use Illuminate\Console\Command;
use Illuminate\Support\Facades\File;

/**
 * One-time (re-runnable) port of the frontend's already-translated copy
 * (frontend/i18n/locales/{en,km}.json) into the CMS tables, so reconnecting
 * the public site + admin panel to the CMS doesn't mean re-typing every
 * English/Khmer string a second time by hand. Reads the JSON files
 * directly rather than hardcoding copies of the strings here, so re-running
 * this after an i18n edit re-syncs the CMS instead of drifting from it.
 *
 * Field mapping notes (see the accompanying plan for the full rationale):
 * - Several i18n strings are split into two parts (e.g. "Build" + "smarter.")
 *   because the English headline renders a trailing word in an accent
 *   color. Khmer has no spaces between words, so these are stored as
 *   separate *_prefix/*_accent (or *_lead/*_accent) CMS fields instead of
 *   being joined with a literal space — joining them would insert an
 *   incorrect space into Khmer text.
 * - Real, already-known contact details (email, phone, Telegram, socials)
 *   are seeded with their real values (pulled from the pre-redesign
 *   fallback constants in stores/siteContent.ts) rather than the
 *   placeholder brackets ("[YOUR EMAIL]") the current static components
 *   show — that placeholder text only exists because the redesign never
 *   carried the already-known values over, not because they're unknown.
 * - Genuinely unknown fields (availability status/note) keep their
 *   placeholder text as the seed value — there's no real data to seed.
 */
class SeedCmsFromFrontend extends Command
{
    protected $signature = 'cms:seed-from-frontend {--path=}';

    protected $description = 'Port hero/about/footer/product copy from the frontend i18n JSON files into the CMS (en + km), so the admin panel opens already populated instead of needing every string re-typed by hand.';

    private array $en = [];
    private array $km = [];

    public function handle(): int
    {
        $frontendPath = $this->option('path') ?: base_path('../frontend');
        $enPath = "{$frontendPath}/i18n/locales/en.json";
        $kmPath = "{$frontendPath}/i18n/locales/km.json";

        if (!File::exists($enPath) || !File::exists($kmPath)) {
            $this->error("Could not find i18n JSON files at {$enPath} / {$kmPath}. Pass --path=/absolute/path/to/frontend if it's not a sibling of this backend directory.");
            return self::FAILURE;
        }

        $this->en = json_decode(File::get($enPath), true, flags: JSON_THROW_ON_ERROR);
        $this->km = json_decode(File::get($kmPath), true, flags: JSON_THROW_ON_ERROR);

        $this->seedHero();
        $this->seedAbout();
        $this->seedFooter();
        $this->seedProducts();

        $this->info('CMS content seeded from frontend i18n files (en + km).');
        return self::SUCCESS;
    }

    /** Dot-path lookup into a decoded i18n JSON array, e.g. "home.hero.eyebrow". */
    private function t(array $source, string $dotted, string $default = ''): string
    {
        $cur = $source;
        foreach (explode('.', $dotted) as $part) {
            if (!is_array($cur) || !array_key_exists($part, $cur)) {
                return $default;
            }
            $cur = $cur[$part];
        }
        return is_string($cur) ? $cur : $default;
    }

    private function upsertBlock(string $key, array $data, array $enContent, array $kmContent): void
    {
        $block = SiteContentBlock::updateOrCreate(['key' => $key], ['data' => $data]);
        $block->translations()->updateOrCreate(['locale' => 'en'], ['content' => $enContent]);
        $block->translations()->updateOrCreate(['locale' => 'km'], ['content' => $kmContent]);
        $this->line("  - site_content_blocks.{$key} upserted (en + km)");
    }

    private function seedHero(): void
    {
        $build = fn(array $d) => [
            'badge_text' => $this->t($d, 'home.hero.eyebrow'),
            'headline_prefix' => $this->t($d, 'home.hero.line1_prefix'),
            'headline_accent' => $this->t($d, 'home.hero.line1_accent'),
            'subheadline_prefix' => $this->t($d, 'home.hero.line2_prefix'),
            'subheadline_accent' => $this->t($d, 'home.hero.line2_accent'),
            'description' => $this->t($d, 'home.hero.lead'),
            'cta_primary_label' => $this->t($d, 'home.hero.cta_primary'),
            'cta_secondary_label' => $this->t($d, 'home.hero.cta_secondary'),
        ];

        $this->upsertBlock(
            'hero',
            ['cta_secondary_url' => '/about'],
            $build($this->en),
            $build($this->km)
        );
    }

    private function seedAbout(): void
    {
        $build = fn(array $d) => [
            'hero_tag' => $this->t($d, 'about.hero.eyebrow'),
            'hero_heading_lead' => $this->t($d, 'about.hero.title_lead'),
            'hero_heading_accent' => $this->t($d, 'about.hero.title_accent'),
            'hero_description' => $this->t($d, 'about.hero.lead'),
            'hero_cta_primary_label' => $this->t($d, 'about.hero.cta_work'),
            'hero_cta_secondary_label' => $this->t($d, 'about.hero.cta_what'),
            'profile_based_in' => $this->t($d, 'about.hero.fact_based_value'),
            'profile_role' => $this->t($d, 'about.hero.fact_role_value'),
            // Genuinely unfilled on the live site today — seeded with the
            // same placeholder text so there's something to edit, not blank.
            'profile_availability_status' => $this->t($d, 'about.hero.fact_status_value'),
            'cta_title_line1' => $this->t($d, 'about.cta.title_line1'),
            'cta_title_line2' => $this->t($d, 'about.cta.title_line2'),
            'cta_description' => $this->t($d, 'about.cta.lead'),
            'cta_primary_label' => $this->t($d, 'about.cta.button'),
        ];

        $this->upsertBlock(
            'about',
            [
                // Already-known real value (see class docblock) — not a
                // placeholder, just never wired to the About page's CTA yet.
                'email' => 'phloeutnong@gmail.com',
                'profile_photo_url' => '',
                'socials' => [
                    ['name' => 'Email', 'href' => 'mailto:phloeutnong@gmail.com'],
                    ['name' => 'Telegram', 'href' => 'https://t.me/Nong_Phloeut'],
                    ['name' => 'Facebook', 'href' => 'https://www.facebook.com/share/18nWjqydNc/?mibextid=wwXIfr'],
                    ['name' => 'TikTok', 'href' => 'https://www.tiktok.com/@nexstack.tech?_r=1'],
                ],
            ],
            $build($this->en),
            $build($this->km)
        );
    }

    private function seedFooter(): void
    {
        $build = fn(array $d) => [
            'address' => $this->t($d, 'contact.info.location_value'),
            'availability_status' => $this->t($d, 'contact.info.availability_value'),
            'availability_note' => $this->t($d, 'contact.info.availability_note'),
        ];

        $this->upsertBlock(
            'footer',
            [
                'email' => 'phloeutnong@gmail.com',
                'phone' => '066 53 86 01',
                'telegram_handle' => 'Nong_Phloeut',
                'telegram_url' => 'https://t.me/Nong_Phloeut',
                'socials' => [
                    ['name' => 'Telegram', 'href' => 'https://t.me/Nong_Phloeut'],
                    ['name' => 'Facebook', 'href' => 'https://www.facebook.com/share/18nWjqydNc/?mibextid=wwXIfr'],
                    ['name' => 'TikTok', 'href' => 'https://www.tiktok.com/@nexstack.tech?_r=1'],
                ],
            ],
            $build($this->en),
            $build($this->km)
        );
    }

    /**
     * The CMS `products` table still only has the two pre-redesign products
     * (nexstack-pos, studio-management) — the current site shows three
     * conceptually different products (Smart Store, Menu, Photo Studio).
     * Re-slugging/creating rows to match the live site's actual product
     * identity, rather than the stale pre-redesign one.
     */
    private function seedProducts(): void
    {
        $specs = [
            [
                'slug' => 'smart-store',
                'name' => 'Smart Store',
                'status' => 'live',
                'accent_color' => '#3B5BDB',
                'sort_order' => 1,
                'descriptionKey' => 'products.config.smart_store_description',
            ],
            [
                'slug' => 'menu',
                'name' => 'Nexstack Menu',
                'status' => 'live',
                'accent_color' => '#F59E0B',
                'sort_order' => 2,
                'descriptionKey' => 'products.config.menu_description',
            ],
            [
                'slug' => 'photo-studio',
                'name' => 'Photo Studio',
                'status' => 'beta',
                'accent_color' => '#0EA5E9',
                'sort_order' => 3,
                'descriptionKey' => 'products.config.photo_studio_description',
            ],
        ];

        foreach ($specs as $spec) {
            $product = Product::updateOrCreate(
                ['slug' => $spec['slug']],
                [
                    'status' => $spec['status'],
                    'cta_type' => 'register',
                    'accent_color' => $spec['accent_color'],
                    'sort_order' => $spec['sort_order'],
                    'is_published' => true,
                ]
            );

            foreach (['en' => $this->en, 'km' => $this->km] as $locale => $source) {
                $description = $this->t($source, $spec['descriptionKey']);
                $product->translations()->updateOrCreate(
                    ['locale' => $locale],
                    [
                        // Brand names are never translated (site-wide rule) —
                        // same literal name in both locale rows.
                        'name' => $spec['name'],
                        'tagline' => '',
                        'summary' => $description,
                        'description' => $description,
                        'cta_label' => $this->t($source, 'products.common.explore'),
                    ]
                );
            }

            $this->line("  - products.{$spec['slug']} upserted (en + km)");
        }
    }
}
