<?php

namespace App\Http\Controllers;

use App\Models\Blog;
use Illuminate\Http\Request;
use Inertia\Inertia;

class BlogController extends Controller
{
    /**
     * Show all published blogs
     */
    public function index()
    {
        $blogs = Blog::where('status', 'published')
            ->orderBy('created_at', 'desc')
            ->get(['id', 'title', 'slug', 'excerpt', 'image', 'author', 'category', 'created_at']);

        return Inertia::render('Blog/Index', [
            'blogs' => $blogs
        ]);
    }

    /**
     * Show single blog post
     */
    public function show($slug)
    {
        $blog = Blog::where('slug', $slug)
            ->where('status', 'published')
            ->firstOrFail();

        return Inertia::render('Blog/Show', [
            'blog' => $blog
        ]);
    }
}
