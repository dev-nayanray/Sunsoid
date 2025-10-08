<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Order;
use Inertia\Inertia;

class OrderController extends Controller
{
    public function index()
    {
        $orders = Order::with(['user', 'items.course'])
            ->latest()
            ->get()
            ->map(function ($order) {
                return [
                    'id' => '#' . $order->id,
                    'customer' => $order->user->name ?? 'Guest User',
                    'email' => $order->user->email ?? 'N/A',
                    'items' => $order->items->count(),
                    'total' => $order->total_amount,
                    'status' => $order->status,
                    'payment_status' => 'paid', // You can add a payment_status field to your orders table
                    'date' => $order->created_at->format('M d, Y')
                ];
            });

        return Inertia::render('Admin/Orders', [
            'orders' => $orders
        ]);
    }
}
