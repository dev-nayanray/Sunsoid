<?php

namespace App\Http\Controllers;

use App\Models\Course;
use Inertia\Inertia;

class CourseController extends Controller
{
    public function index()
    {
        $courses = Course::all(); // fetch all courses dynamically
        return Inertia::render('Courses/Index', [
            'courses' => $courses
        ]);
    }

    public function show($slug)
    {
        $course = Course::where('slug', $slug)->firstOrFail();
        return Inertia::render('Courses/Show', [
            'course' => $course
        ]);
    }


}
