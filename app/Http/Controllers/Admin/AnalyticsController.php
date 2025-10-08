<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\User;
use App\Models\Course;
use App\Models\Order;
use App\Models\Contact;
use Inertia\Inertia;

class AnalyticsController extends Controller
{
    public function index()
    {
        // Get analytics data
        $totalUsers = User::count();
        $totalCourses = Course::count();
        $totalOrders = Order::count();
        $totalContacts = Contact::count();

        // Monthly data for charts
        $monthlyUsers = User::selectRaw('MONTH(created_at) as month, COUNT(*) as count')
            ->whereYear('created_at', date('Y'))
            ->groupBy('month')
            ->orderBy('month')
            ->get();

        $monthlyOrders = Order::selectRaw('MONTH(created_at) as month, COUNT(*) as count, SUM(total_amount) as revenue')
            ->whereYear('created_at', date('Y'))
            ->groupBy('month')
            ->orderBy('month')
            ->get();

        // Top performing courses
        $topCourses = Course::withCount('orders')
            ->orderBy('orders_count', 'desc')
            ->limit(5)
            ->get()
            ->map(function ($course) {
                return [
                    'id' => $course->id,
                    'title' => $course->title,
                    'enrollments' => $course->orders_count,
                    'revenue' => $course->orders->sum('total_amount') ?? 0
                ];
            });

        // Recent activity
        $recentActivity = collect()
            ->merge(User::latest()->limit(3)->get()->map(function ($user) {
                return [
                    'type' => 'user_registered',
                    'message' => "New user registered: {$user->name}",
                    'time' => $user->created_at->diffForHumans()
                ];
            }))
            ->merge(Order::latest()->limit(3)->get()->map(function ($order) {
                return [
                    'type' => 'order_placed',
                    'message' => "New order placed: #{$order->id}",
                    'time' => $order->created_at->diffForHumans()
                ];
            }))
            ->sortByDesc('created_at')
            ->take(10);

        return Inertia::render('Admin/Analytics', [
            'stats' => [
                'totalUsers' => $totalUsers,
                'totalCourses' => $totalCourses,
                'totalOrders' => $totalOrders,
                'totalContacts' => $totalContacts,
            ],
            'monthlyUsers' => $monthlyUsers,
            'monthlyOrders' => $monthlyOrders,
            'topCourses' => $topCourses,
            'recentActivity' => $recentActivity
        ]);
    }
}
