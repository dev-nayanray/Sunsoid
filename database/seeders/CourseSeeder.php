<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\Course;

class CourseSeeder extends Seeder
{
    public function run(): void
    {
        Course::insert([
            [
                'title' => 'Japanese for Beginners',
                'description' => 'Start learning Japanese with basics of reading, writing, and speaking.',
                'price' => 120,
                'category' => 'beginner',
                'image' => '/images/japanese-course.jpg',
                'created_at' => now(),
                'updated_at' => now(),
            ],
            [
                'title' => 'JLPT N5 Preparation',
                'description' => 'Prepare for the Japanese Language Proficiency Test N5 level.',
                'price' => 150,
                'category' => 'jlpt',
                'image' => '/images/jlpt-n5.jpg',
                'created_at' => now(),
                'updated_at' => now(),
            ],
            [
                'title' => 'Business Japanese',
                'description' => 'Learn Japanese for corporate and professional environments.',
                'price' => 200,
                'category' => 'business',
                'image' => '/images/business-japanese.jpg',
                'created_at' => now(),
                'updated_at' => now(),
            ],
            [
                'title' => 'Visa & Immigration Guidance',
                'description' => 'Learn the language and visa requirements for Japan or other countries.',
                'price' => 80,
                'category' => 'visa',
                'image' => '/images/visa-guidance.jpg',
                'created_at' => now(),
                'updated_at' => now(),
            ],
        ]);
    }
}
