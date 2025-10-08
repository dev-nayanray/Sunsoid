<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\User;
use Inertia\Inertia;

class UserController extends Controller
{
    public function index()
    {
        $users = User::all()->map(function ($user) {
            return [
                'id' => $user->id,
                'name' => $user->name,
                'email' => $user->email,
                'role' => $user->role ?? 'student',
                'status' => 'active', // You can add a status field to your users table
                'courses_count' => 0, // Will be updated when order relationships are added
                'last_login' => $user->updated_at?->diffForHumans() ?? 'Never',
                'created_at' => $user->created_at->format('M d, Y')
            ];
        });

        return Inertia::render('Admin/Users', [
            'users' => $users
        ]);
    }
}
