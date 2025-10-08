<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Inertia\Inertia;
use App\Models\Course;
use App\Models\Blog;
use App\Models\Testimonial;

class HomeController extends Controller
{
    public function index()
    {
        // Fetch all courses
        $courses = Course::all();

        // Fetch latest published blog posts
        $blogPosts = Blog::where('status', 'published')
            ->orderBy('created_at', 'desc')
            ->get(['id', 'title', 'slug', 'excerpt', 'image', 'author', 'category']);

        // Fetch approved testimonials with high ratings for display
        $testimonials = Testimonial::approved()
            ->highRated(4)
            ->orderBy('rating', 'desc')
            ->orderBy('created_at', 'desc')
            ->limit(6)
            ->get()
            ->map(function ($testimonial) {
                return [
                    'id' => $testimonial->id,
                    'name' => $testimonial->name,
                    'position' => $testimonial->position, // This will use the accessor
                    'feedback' => $testimonial->feedback, // This will use the accessor
                    'avatar' => $testimonial->avatar,     // This will use the accessor
                    'rating' => $testimonial->rating,
                    'is_approved' => $testimonial->is_approved,
                ];
            });

        return Inertia::render('Home', [
            'courses' => $courses,
            'blogPosts' => $blogPosts,
            'testimonials' => $testimonials,
        ]);
    }

    public function dashboard()
    {
        return Inertia::render('Dashboard');
    }
}
