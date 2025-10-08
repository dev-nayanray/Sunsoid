<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Testimonial;
use Inertia\Inertia;

class TestimonialController extends Controller
{
    /**
     * Display a listing of testimonials (for admin or homepage)
     */
    public function index()
    {
        $testimonials = Testimonial::orderBy('created_at', 'desc')->get();

        return Inertia::render('Testimonials/Index', [
            'testimonials' => $testimonials
        ]);
    }

    /**
     * Show a single testimonial
     */
    public function show($id)
    {
        $testimonial = Testimonial::findOrFail($id);

        return Inertia::render('Testimonials/Show', [
            'testimonial' => $testimonial
        ]);
    }

    /**
     * Show form to create a new testimonial
     */
    public function create()
    {
        return Inertia::render('Testimonials/Create');
    }

    /**
     * Store a newly created testimonial
     */
    public function store(Request $request)
    {
        $request->validate([
            'name' => 'required|string|max:255',
            'designation' => 'nullable|string|max:255',
            'message' => 'required|string|max:1000',
            'image' => 'nullable|image|max:2048',
            'rating' => 'nullable|integer|min:1|max:5',
            'is_approved' => 'nullable|boolean',
        ]);

        $data = $request->all();

        // Handle image upload if exists
        if ($request->hasFile('image')) {
            $data['image'] = $request->file('image')->store('testimonials', 'public');
        }

        // Set default approval status if not provided
        if (!isset($data['is_approved'])) {
            $data['is_approved'] = false; // Require admin approval by default
        }

        Testimonial::create($data);

        return redirect()->route('testimonials.index')->with('success', 'Testimonial created successfully and is pending approval.');
    }

    /**
     * Show form to edit a testimonial
     */
    public function edit($id)
    {
        $testimonial = Testimonial::findOrFail($id);

        return Inertia::render('Testimonials/Edit', [
            'testimonial' => $testimonial
        ]);
    }

    /**
     * Update a testimonial
     */
    public function update(Request $request, $id)
    {
        $testimonial = Testimonial::findOrFail($id);

        $request->validate([
            'name' => 'required|string|max:255',
            'designation' => 'nullable|string|max:255',
            'message' => 'required|string|max:1000',
            'image' => 'nullable|image|max:2048',
            'rating' => 'nullable|integer|min:1|max:5',
            'is_approved' => 'nullable|boolean',
        ]);

        $data = $request->all();

        // Handle image upload if exists
        if ($request->hasFile('image')) {
            $data['image'] = $request->file('image')->store('testimonials', 'public');
        }

        $testimonial->update($data);

        return redirect()->route('testimonials.index')->with('success', 'Testimonial updated successfully.');
    }

    /**
     * Delete a testimonial
     */
    public function destroy($id)
    {
        $testimonial = Testimonial::findOrFail($id);
        $testimonial->delete();

        return redirect()->route('testimonials.index')->with('success', 'Testimonial deleted successfully.');
    }
}
