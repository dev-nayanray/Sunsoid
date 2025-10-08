<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Course;
use Inertia\Inertia;

class CourseController extends Controller
{
    public function index()
    {
        $courses = Course::withCount('orderItems')
            ->with('orderItems')
            ->get()
            ->map(function ($course) {
                $revenue = $course->orderItems->sum(function ($item) {
                    return $item->price * $item->quantity;
                });

                return [
                    'id' => $course->id,
                    'title' => $course->title,
                    'description' => $course->description,
                    'price' => $course->price,
                    'image' => $course->image ?? '/images/course-placeholder.jpg',
                    'duration' => $course->duration ?? 'N/A',
                    'status' => 'published', // You can add a status field to your courses table
                    'students' => $course->order_items_count,
                    'revenue' => $revenue,
                    'rating' => 4.8, // You can calculate this from reviews if you have them
                    'created_at' => $course->created_at->format('M d, Y')
                ];
            });

        return Inertia::render('Admin/Courses', [
            'courses' => $courses
        ]);
    }
}
