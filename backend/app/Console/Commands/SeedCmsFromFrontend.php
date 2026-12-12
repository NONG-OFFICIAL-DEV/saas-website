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

    /**
     * Hardcoded per-locale, NOT pulled from i18n: `home.hero.*` was
     * deliberately deleted from the frontend's en.json/km.json once
     * NxHero.vue was wired to read these straight from the CMS (same
     * reasoning as seedAbout()'s $heroAndCta below) — re-deriving them
     * from i18n here would silently wipe them back to empty strings on
     * every re-run, which is exactly what happened once already.
     */
    private function seedHero(): void
    {
        $content = [
            'en' => [
                'badge_text' => 'DIGITAL PRODUCTS · BUSINESS SOLUTIONS',
                'headline_prefix' => 'Build',
                'headline_accent' => 'smarter.',
                'subheadline_prefix' => 'Run',
                'subheadline_accent' => 'better.',
                'description' => 'Everything your business needs to operate, grow, and work smarter, powered by thoughtfully designed digital products.',
                'cta_primary_label' => 'Explore our products',
                'cta_secondary_label' => 'About Nexstack',
            ],
            'km' => [
                'badge_text' => 'ផលិតផលឌីជីថល · ដំណោះស្រាយអាជីវកម្ម',
                'headline_prefix' => 'សាងសង់',
                'headline_accent' => 'ឱ្យឆ្លាតវៃជាងមុន',
                'subheadline_prefix' => 'ដំណើរការ',
                'subheadline_accent' => 'ឱ្យកាន់តែប្រសើរ',
                'description' => 'អ្វីៗគ្រប់យ៉ាងដែលអាជីវកម្មរបស់អ្នកត្រូវការសម្រាប់ប្រតិបត្តិការ រីកចម្រើន និងធ្វើការឱ្យឆ្លាតវៃជាងមុន ដោយមានផលិតផលឌីជីថលរចនាយ៉ាងយកចិត្តទុកដាក់ជាកម្លាំងជំរុញ។',
                'cta_primary_label' => 'ស្វែងយល់ផលិតផលរបស់យើង',
                'cta_secondary_label' => 'អំពី Nexstack',
            ],
        ];

        $this->upsertBlock(
            'hero',
            ['cta_secondary_url' => '/about'],
            $content['en'],
            $content['km']
        );
    }

    /**
     * `services_*`/`approach_*` replace an older `story_*`/`audience_*`/
     * `products_*`/`approach_cards` schema that matched a pre-redesign
     * version of the About page — those sections (Story, Audience
     * examples, Products intro, 4 approach cards) don't exist on the
     * current page at all. The current page instead has a "My Services"
     * section (3 rows: Web/Mobile/Design) and a 3-step "Approach"
     * timeline, both pulled here from `about.services.*`/`about.approach.*`.
     * Row/step icons and numbers stay in the Vue components' own code
     * (decorative/positional, not real content).
     */
    /**
     * Entirely hardcoded per-locale, NOT pulled from i18n. Every i18n key
     * this used to read from (`about.hero.*`, `about.cta.*`,
     * `about.services.*`, `about.approach.*`) was deliberately deleted from
     * the frontend's en.json/km.json once the matching Vue component was
     * wired to read it straight from the CMS instead (the CMS became the
     * sole source of truth for all of it) — re-deriving any of it from
     * i18n here would silently wipe it back to empty strings on every
     * re-run, which is exactly what happened (twice) before this was
     * caught. Values below are the real copy, captured before each round
     * of i18n cleanup landed.
     */
    private function seedAbout(): void
    {
        $content = [
            'en' => [
                'hero_tag' => 'About',
                'hero_heading_lead' => 'A developer who turns ideas into',
                'hero_heading_accent' => 'digital experiences.',
                'hero_description' => 'Nexstack is an independent freelance brand focused on building modern websites, applications, and digital solutions that help businesses grow.',
                'hero_cta_primary_label' => 'Work with me',
                'hero_cta_secondary_label' => 'What I do',
                'profile_name' => 'Nong Phloeut',
                'profile_based_in' => 'Phnom Penh, Cambodia',
                'profile_role' => 'Independent developer',
                'profile_availability_status' => '[Add availability]',
                'services_tag' => 'What I do',
                'services_title' => 'Three things, done well.',
                'services_intro' => 'I work on a small number of projects at a time, so each one gets my full attention.',
                'services_rows' => [
                    [
                        'title' => 'Web Development',
                        'description' => 'Fast, clear websites that look right on every screen and are easy for you to update.',
                        'items' => ['Business and corporate websites', 'E-commerce and landing pages', 'CMS development'],
                    ],
                    [
                        'title' => 'Mobile & Software Development',
                        'description' => 'Apps and custom systems built around the way your business actually works.',
                        'items' => ['iOS, Android and cross-platform apps', 'Custom systems, POS and booking', 'APIs and integrations'],
                    ],
                    [
                        'title' => 'UI/UX Design',
                        'description' => 'Interfaces that are simple to understand and pleasant to use, designed before they are built.',
                        'items' => ['Website and mobile app design', 'Dashboards and prototypes', 'Design systems'],
                    ],
                ],
                'approach_tag' => 'My approach',
                'approach_title' => 'Understand. Build. Deliver.',
                'approach_steps' => [
                    ['title' => 'Understand', 'description' => 'We talk first. I learn your goals, your customers and what success looks like, then agree a simple plan.'],
                    ['title' => 'Build', 'description' => 'I design and develop in small steps and show you real progress along the way, so there are no surprises.'],
                    ['title' => 'Deliver', 'description' => 'I launch it, make sure it works, and walk you through everything so you can use it with confidence.'],
                ],
                'cta_title_line1' => 'Have an idea?',
                'cta_title_line2' => "Let's build it.",
                'cta_description' => "Tell me what you have in mind. I'll reply with a few questions and a simple next step.",
                'cta_primary_label' => 'Start a conversation',
            ],
            'km' => [
                'hero_tag' => 'អំពីខ្ញុំ',
                'hero_heading_lead' => 'អ្នកអភិវឌ្ឍន៍ដែលបំប្លែងគំនិតទៅជា',
                'hero_heading_accent' => 'បទពិសោធន៍ឌីជីថល',
                'hero_description' => 'Nexstack គឺជាម៉ាក freelance ឯករាជ្យ ផ្តោតលើការបង្កើតគេហទំព័រ កម្មវិធី និងដំណោះស្រាយឌីជីថលទំនើប ដើម្បីជួយអាជីវកម្មរបស់អ្នកឱ្យរីកចម្រើន។',
                'hero_cta_primary_label' => 'ធ្វើការជាមួយខ្ញុំ',
                'hero_cta_secondary_label' => 'អ្វីដែលខ្ញុំធ្វើ',
                // Proper noun, never translated — same literal value in both
                // locale rows (matches how product brand names are seeded).
                'profile_name' => 'Nong Phloeut',
                'profile_based_in' => 'ភ្នំពេញ កម្ពុជា',
                'profile_role' => 'អ្នកអភិវឌ្ឍន៍ឯករាជ្យ',
                'profile_availability_status' => '[បញ្ចូលស្ថានភាពទំនេររបស់អ្នកនៅទីនេះ]',
                'services_tag' => 'អ្វីដែលខ្ញុំធ្វើ',
                'services_title' => 'បីជំនាញសំខាន់ ដែលធ្វើបានល្អ',
                'services_intro' => 'ខ្ញុំធ្វើការលើគម្រោងមួយចំនួនតូចក្នុងពេលតែមួយ ដើម្បីឱ្យគម្រោងនីមួយៗទទួលបានការយកចិត្តទុកដាក់ពេញលេញ។',
                'services_rows' => [
                    [
                        'title' => 'អភិវឌ្ឍន៍គេហទំព័រ',
                        'description' => 'គេហទំព័រដែលរហ័ស ច្បាស់លាស់ បង្ហាញបានត្រឹមត្រូវលើគ្រប់ទំហំអេក្រង់ និងងាយស្រួលសម្រាប់អ្នកធ្វើបច្ចុប្បន្នភាព។',
                        'items' => ['គេហទំព័រអាជីវកម្ម និងក្រុមហ៊ុន', 'គេហទំព័រលក់ដូរអនឡាញ និងទំព័រណែនាំផលិតផល', 'អភិវឌ្ឍន៍ប្រព័ន្ធគ្រប់គ្រងមាតិកា (CMS)'],
                    ],
                    [
                        'title' => 'អភិវឌ្ឍន៍កម្មវិធីទូរស័ព្ទ និងសូហ្វវែរ',
                        'description' => 'កម្មវិធី និងប្រព័ន្ធតាមតម្រូវការ ដែលបង្កើតឡើងឱ្យសមស្របនឹងរបៀបដំណើរការអាជីវកម្មរបស់អ្នកពិតប្រាកដ។',
                        'items' => ['កម្មវិធី iOS, Android និងប្រភេទដំណើរការលើគ្រប់វេទិកា', 'ប្រព័ន្ធតាមតម្រូវការ ប្រព័ន្ធលក់ (POS) និងប្រព័ន្ធកក់', 'API និងការភ្ជាប់ប្រព័ន្ធផ្សេងៗ'],
                    ],
                    [
                        'title' => 'រចនា UI/UX',
                        'description' => 'ចំណុចប្រទាក់ដែលងាយយល់ និងប្រើប្រាស់កក់ក្ដៅ ដោយរចនារួចជាស្រេចមុននឹងអភិវឌ្ឍន៍។',
                        'items' => ['រចនាគេហទំព័រ និងកម្មវិធីទូរស័ព្ទ', 'ផ្ទាំងគ្រប់គ្រង និងគំរូសាកល្បង', 'ប្រព័ន្ធរចនា (Design systems)'],
                    ],
                ],
                'approach_tag' => 'វិធីសាស្ត្ររបស់ខ្ញុំ',
                'approach_title' => 'យល់ដឹង។ អភិវឌ្ឍន៍។ បញ្ជូន',
                'approach_steps' => [
                    ['title' => 'យល់ដឹង', 'description' => 'ចាប់ផ្តើមដោយការសន្ទនា។ ខ្ញុំសិក្សាអំពីគោលដៅ អតិថិជន និងលក្ខណៈជោគជ័យរបស់អ្នក រួចព្រមព្រៀងលើផែនការសាមញ្ញមួយ។'],
                    ['title' => 'អភិវឌ្ឍន៍', 'description' => 'ខ្ញុំរចនា និងអភិវឌ្ឍន៍ជាជំហានៗតូចៗ ព្រមទាំងបង្ហាញអ្នកនូវដំណើរការពិតប្រាកដជាប្រចាំ ដើម្បីកុំឱ្យមានការភ្ញាក់ផ្អើល។'],
                    ['title' => 'បញ្ជូន', 'description' => 'ខ្ញុំដាក់ឱ្យដំណើរការ ធ្វើឱ្យប្រាកដថាវាដំណើរការល្អ និងណែនាំអ្នកពីគ្រប់យ៉ាង ដើម្បីឱ្យអ្នកប្រើប្រាស់បានដោយទំនុកចិត្ត។'],
                ],
                'cta_title_line1' => 'មានគំនិតមួយហើយមែនទេ?',
                'cta_title_line2' => 'តោះអភិវឌ្ឍន៍វាជាមួយគ្នា',
                'cta_description' => 'ប្រាប់ខ្ញុំអំពីគំនិតរបស់អ្នក ខ្ញុំនឹងឆ្លើយតបជាមួយសំណួរមួយចំនួន និងជំហានបន្ទាប់ដ៏សាមញ្ញ។',
                'cta_primary_label' => 'ចាប់ផ្តើមសន្ទនា',
            ],
        ];

        $this->upsertBlock(
            'about',
            [
                // Already-known real value (see class docblock) — not a
                // placeholder, just never wired to the About page's CTA yet.
                'email' => 'phloeutnong@gmail.com',
                'profile_photo_url' => '',
            ],
            $content['en'],
            $content['km']
        );
    }

    /**
     * Hardcoded per-locale, NOT pulled from i18n — same reasoning as
     * seedHero()/seedAbout() above: `contact.info.location_value`/
     * `availability_value`/`availability_note` were deliberately deleted
     * from the frontend's en.json/km.json once NxContactInfoList.vue was
     * wired to read these straight from the CMS.
     */
    private function seedFooter(): void
    {
        $content = [
            'en' => [
                'address' => 'Phnom Penh, Cambodia',
                'availability_status' => '[Open for new projects: add your status]',
                'availability_note' => 'Project inquiries welcome. [Typical reply time: add yours]',
            ],
            'km' => [
                'address' => 'ភ្នំពេញ ប្រទេសកម្ពុជា',
                'availability_status' => '[បើកទទួលគម្រោងថ្មី៖ សូមបញ្ចូលស្ថានភាពរបស់អ្នក]',
                'availability_note' => 'ស្វាគមន៍រាល់ការសាកសួរអំពីគម្រោង។ [រយៈពេលឆ្លើយតបជាធម្មតា៖ សូមបញ្ចូលរបស់អ្នក]',
            ],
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
            $content['en'],
            $content['km']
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
