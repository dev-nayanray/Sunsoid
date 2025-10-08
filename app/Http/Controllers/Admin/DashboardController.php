<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Course;
use App\Models\Order;
use App\Models\User;
use App\Models\Contact;
use Inertia\Inertia;
use Illuminate\Support\Facades\DB;

class DashboardController extends Controller
{
    public function index()
    {
        // Get real statistics
        $totalCourses = Course::count();
        $totalOrders = Order::count();
        $totalUsers = User::count();
        $totalContacts = Contact::count();

        // Calculate total revenue
        $totalRevenue = Order::sum('total_amount');

        // Get recent orders with proper relationships
        $recentOrders = Order::with(['user', 'items.course'])
            ->latest()
            ->take(5)
            ->get()
            ->map(function ($order) {
                return [
                    'id' => '#' . $order->id,
                    'customer' => $order->user->name ?? 'Guest User',
                    'course' => $order->items->first()?->course->title ?? 'Course',
                    'amount' => '$' . number_format($order->total_amount, 2),
                    'status' => $order->status,
                    'time' => $order->created_at->diffForHumans()
                ];
            });

        // Get top courses
        $topCourses = Course::withCount('orderItems')
            ->with('orderItems')
            ->orderBy('order_items_count', 'desc')
            ->take(3)
            ->get()
            ->map(function ($course) {
                $revenue = $course->orderItems->sum(function ($item) {
                    return $item->price * $item->quantity;
                });

                return [
                    'name' => $course->title,
                    'students' => $course->order_items_count,
                    'revenue' => '$' . number_format($revenue, 0),
                    'rating' => 4.8 // You can calculate this from reviews if you have them
                ];
            });

        // Get monthly growth (mock data for now - you can implement real calculations)
        $monthlyGrowth = [
            'revenue' => '+20.1%',
            'courses' => '+2',
            'orders' => '+12%',
            'users' => '+8.2%'
        ];

        // Get recent activity (mock data for now)
        $recentActivity = [
            [
                'type' => 'course_completed',
                'message' => 'John Doe completed the course Advanced React Development',
                'time' => '2 hours ago'
            ],
            [
                'type' => 'course_published',
                'message' => 'New course Python for Data Science was published',
                'time' => '4 hours ago'
            ],
            [
                'type' => 'review_added',
                'message' => 'Jane Smith left a 5-star review for Node.js Masterclass',
                'time' => '6 hours ago'
            ]
        ];

        return Inertia::render('Admin/Dashboard', [
            'stats' => [
                [
                    'name' => 'Total Revenue',
                    'value' => '$' . number_format($totalRevenue, 2),
                    'change' => $monthlyGrowth['revenue'],
                    'changeType' => 'increase',
                    'icon' => 'DollarSign',
                    'color' => 'text-green-600',
                    'bgColor' => 'bg-green-50'
                ],
                [
                    'name' => 'Total Courses',
                    'value' => $totalCourses,
                    'change' => $monthlyGrowth['courses'],
                    'changeType' => 'increase',
                    'icon' => 'BookOpen',
                    'color' => 'text-blue-600',
                    'bgColor' => 'bg-blue-50'
                ],
                [
                    'name' => 'Total Orders',
                    'value' => $totalOrders,
                    'change' => $monthlyGrowth['orders'],
                    'changeType' => 'increase',
                    'icon' => 'ShoppingCart',
                    'color' => 'text-purple-600',
                    'bgColor' => 'bg-purple-50'
                ],
                [
                    'name' => 'Active Users',
                    'value' => $totalUsers,
                    'change' => $monthlyGrowth['users'],
                    'changeType' => 'increase',
                    'icon' => 'Users',
                    'color' => 'text-orange-600',
                    'bgColor' => 'bg-orange-50'
                ]
            ],
            'recentOrders' => $recentOrders,
            'topCourses' => $topCourses,
            'totalContacts' => $totalContacts,
            'recentActivity' => $recentActivity
        ]);
    }
}
