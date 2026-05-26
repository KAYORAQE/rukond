<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\Banner;
use App\Models\HomeCategory;
use App\Models\Testimonial;
use Illuminate\Support\Facades\Schema;

class MainContentSeeder extends Seeder
{
    /**
     * Run the database seeds.
     *
     * @return void
     */
    public function run()
    {
        // Only insert sample data if tables are empty to avoid duplicates
        if (Banner::count() === 0) {
            $bannerData = [
                'title' => 'Run anywhere — comfort everywhere.',
                'description' => 'High quality footwear for everyday adventures.',
                'image' => 'assets/images/home-three/home-3-bg.jpg',
                'link' => '/shop',
            ];
            if (Schema::hasColumn('banners', 'sort')) {
                $bannerData['sort'] = 1;
            }
            if (Schema::hasColumn('banners', 'subtitle')) {
                $bannerData['subtitle'] = 'NEW COLLECTION';
            }
            Banner::create($bannerData);

            $bannerData2 = [
                'title' => 'Bold style. Lasting comfort.',
                'description' => 'Discover the summer essentials made for movement.',
                'image' => 'assets/images/home-three/home-3-bg-2.jpg',
                'link' => '/shop',
            ];
            if (Schema::hasColumn('banners', 'sort')) {
                $bannerData2['sort'] = 2;
            }
            if (Schema::hasColumn('banners', 'subtitle')) {
                $bannerData2['subtitle'] = 'SUMMER 2025';
            }
            Banner::create($bannerData2);
        }

        if (HomeCategory::count() === 0) {
            $c1 = [
                'title' => 'Women',
                'image' => 'assets/images/categories/cat-women.jpg',
                'link' => '/category/women',
            ];
            if (Schema::hasColumn('home_categories', 'sort')) {
                $c1['sort'] = 1;
            }
            if (Schema::hasColumn('home_categories', 'subtitle')) {
                $c1['subtitle'] = 'New arrivals';
            }
            HomeCategory::create($c1);

            $c2 = [
                'title' => 'Men',
                'image' => 'assets/images/categories/cat-men.jpg',
                'link' => '/category/men',
            ];
            if (Schema::hasColumn('home_categories', 'sort')) {
                $c2['sort'] = 2;
            }
            if (Schema::hasColumn('home_categories', 'subtitle')) {
                $c2['subtitle'] = 'Best sellers';
            }
            HomeCategory::create($c2);

            $c3 = [
                'title' => 'Kids',
                'image' => 'assets/images/categories/cat-kids.jpg',
                'link' => '/category/kids',
            ];
            if (Schema::hasColumn('home_categories', 'sort')) {
                $c3['sort'] = 3;
            }
            if (Schema::hasColumn('home_categories', 'subtitle')) {
                $c3['subtitle'] = 'Comfort for little feet';
            }
            HomeCategory::create($c3);
        }

        if (Testimonial::count() === 0) {
            $t1 = ['author' => 'Kim Douglas'];
            if (Schema::hasColumn('testimonials', 'text')) {
                $t1['text'] = 'Quickly exploit worldwide leadership long-term high-impact outside the box thinking.';
            }
            if (Schema::hasColumn('testimonials', 'avatar')) {
                $t1['avatar'] = 'assets/images/testimonial/testimonial-v1-2.png';
            } elseif (Schema::hasColumn('testimonials', 'image')) {
                $t1['image'] = 'assets/images/testimonial/testimonial-v1-2.png';
            }
            if (Schema::hasColumn('testimonials', 'role')) {
                $t1['role'] = 'React Developer';
            }
            if (Schema::hasColumn('testimonials', 'sort')) {
                $t1['sort'] = 1;
            }
            if (!Schema::hasColumn('testimonials', 'avatar') && Schema::hasColumn('testimonials', 'image')) {
                $t1['image'] = $t1['avatar'];
                unset($t1['avatar']);
            }
            Testimonial::create($t1);

            $t2 = ['author' => 'Anna Smith'];
            if (Schema::hasColumn('testimonials', 'text')) {
                $t2['text'] = 'The products are comfortable and stylish — my go-to brand.';
            }
            if (Schema::hasColumn('testimonials', 'avatar')) {
                $t2['avatar'] = 'assets/images/testimonial/testimonial-v1-1.png';
            } elseif (Schema::hasColumn('testimonials', 'image')) {
                $t2['image'] = 'assets/images/testimonial/testimonial-v1-1.png';
            }
            if (Schema::hasColumn('testimonials', 'role')) {
                $t2['role'] = 'Designer';
            }
            if (Schema::hasColumn('testimonials', 'sort')) {
                $t2['sort'] = 2;
            }
            if (!Schema::hasColumn('testimonials', 'avatar') && Schema::hasColumn('testimonials', 'image')) {
                $t2['image'] = $t2['avatar'];
                unset($t2['avatar']);
            }
            Testimonial::create($t2);

            $t3 = ['author' => 'John Doe'];
            if (Schema::hasColumn('testimonials', 'text')) {
                $t3['text'] = 'Great build quality and fast delivery. Highly recommended.';
            }
            if (Schema::hasColumn('testimonials', 'avatar')) {
                $t3['avatar'] = 'assets/images/testimonial/testimonial-v1-3.png';
            } elseif (Schema::hasColumn('testimonials', 'image')) {
                $t3['image'] = 'assets/images/testimonial/testimonial-v1-3.png';
            }
            if (Schema::hasColumn('testimonials', 'role')) {
                $t3['role'] = 'Product Manager';
            }
            if (Schema::hasColumn('testimonials', 'sort')) {
                $t3['sort'] = 3;
            }
            if (!Schema::hasColumn('testimonials', 'avatar') && Schema::hasColumn('testimonials', 'image')) {
                $t3['image'] = $t3['avatar'];
                unset($t3['avatar']);
            }
            Testimonial::create($t3);
        }
    }
}
