<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Inertia\Inertia;

class SettingsController extends Controller
{
    public function index()
    {
        return Inertia::render('Admin/Settings', [
            'settings' => [
                'site_name' => 'Ailio Learning Platform',
                'site_description' => 'Your premier destination for online learning',
                'contact_email' => 'admin@ailio.com',
                'maintenance_mode' => false,
                'allow_registration' => true,
                'email_notifications' => true,
                'analytics_enabled' => true,
            ]
        ]);
    }

    public function update(Request $request)
    {
        // Validate the request
        $validated = $request->validate([
            'site_name' => 'required|string|max:255',
            'site_description' => 'required|string|max:500',
            'contact_email' => 'required|email',
            'maintenance_mode' => 'boolean',
            'allow_registration' => 'boolean',
            'email_notifications' => 'boolean',
            'analytics_enabled' => 'boolean',
        ]);

        // In a real application, you would save these to the database
        // For now, we'll just return success
        return back()->with('success', 'Settings updated successfully!');
    }
}
