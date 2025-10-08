<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\Testimonial;

class TestimonialSeeder extends Seeder
{
    public function run(): void
    {
        // Clear existing testimonials
        Testimonial::truncate();

        $testimonials = [
            [
                'name' => 'Sarah Johnson',
                'designation' => 'Marketing Manager',
                'message' => 'Sunsoid transformed my language learning journey! The interactive lessons and AI-powered feedback helped me achieve fluency in Spanish within 6 months. The platform is incredibly intuitive and the progress tracking keeps me motivated.',
                'image' => null,
                'rating' => 5,
                'is_approved' => true,
            ],
            [
                'name' => 'Michael Chen',
                'designation' => 'Software Engineer',
                'message' => 'As a busy professional, I needed a flexible language learning solution. Sunsoid\'s mobile app and bite-sized lessons fit perfectly into my schedule. I went from beginner to conversational French in just 4 months!',
                'image' => null,
                'rating' => 5,
                'is_approved' => true,
            ],
            [
                'name' => 'Emma Rodriguez',
                'designation' => 'Business Analyst',
                'message' => 'The personalized learning path on Sunsoid is incredible. It adapts to my pace and focuses on areas where I need improvement. I\'ve never felt so confident speaking German in professional settings.',
                'image' => null,
                'rating' => 5,
                'is_approved' => true,
            ],
            [
                'name' => 'David Kim',
                'designation' => 'Product Manager',
                'message' => 'What sets Sunsoid apart is the real-world conversation practice. The AI conversations feel natural and have helped me tremendously with my Korean pronunciation and cultural understanding.',
                'image' => null,
                'rating' => 4,
                'is_approved' => true,
            ],
            [
                'name' => 'Lisa Thompson',
                'designation' => 'Teacher',
                'message' => 'I\'ve tried many language apps, but Sunsoid\'s teaching methodology is superior. The gamification elements make learning addictive, and the community features help me stay accountable.',
                'image' => null,
                'rating' => 5,
                'is_approved' => true,
            ],
            [
                'name' => 'Ahmed Al-Rashid',
                'designation' => 'Consultant',
                'message' => 'Moving to an English-speaking country was challenging until I found Sunsoid. The platform\'s focus on practical vocabulary and business English has been invaluable for my career transition.',
                'image' => null,
                'rating' => 5,
                'is_approved' => true,
            ],
            [
                'name' => 'Maria Santos',
                'designation' => 'Graphic Designer',
                'message' => 'The visual learning approach on Sunsoid is perfect for creative minds like mine. Learning Italian through images, videos, and interactive content has been both effective and enjoyable.',
                'image' => null,
                'rating' => 4,
                'is_approved' => true,
            ],
            [
                'name' => 'James Wilson',
                'designation' => 'Sales Representative',
                'message' => 'Sunsoid\'s pronunciation training is exceptional. The real-time feedback and comparison with native speakers helped me perfect my Japanese accent. My clients can\'t believe I\'m not a native speaker!',
                'image' => null,
                'rating' => 5,
                'is_approved' => true,
            ],
            [
                'name' => 'Anna Kowalski',
                'designation' => 'HR Manager',
                'message' => 'The cultural insights and context provided by Sunsoid make all the difference. Learning Mandarin is not just about words, but understanding the culture behind them. This platform excels at that.',
                'image' => null,
                'rating' => 4,
                'is_approved' => true,
            ],
            [
                'name' => 'Carlos Mendoza',
                'designation' => 'Entrepreneur',
                'message' => 'As someone who travels frequently for business, Sunsoid\'s offline mode and travel-focused content have been lifesavers. I can continue learning Portuguese even without internet access.',
                'image' => null,
                'rating' => 5,
                'is_approved' => true,
            ],
            [
                'name' => 'Sophie Laurent',
                'designation' => 'Journalist',
                'message' => 'The writing exercises and grammar explanations on Sunsoid are comprehensive yet easy to understand. My Arabic writing skills have improved dramatically, opening up new career opportunities.',
                'image' => null,
                'rating' => 4,
                'is_approved' => true,
            ],
            [
                'name' => 'Ryan Park',
                'designation' => 'Student',
                'message' => 'Sunsoid makes learning fun! The achievement system and streaks keep me coming back every day. I\'ve been consistent with Russian for 8 months now, which I never thought possible.',
                'image' => null,
                'rating' => 5,
                'is_approved' => true,
            ]
        ];

        foreach ($testimonials as $testimonial) {
            Testimonial::create($testimonial);
        }

        // Create a few more using the factory for variety
        Testimonial::factory(8)->create([
            'is_approved' => true,
            'rating' => 4
        ]);
    }
}
