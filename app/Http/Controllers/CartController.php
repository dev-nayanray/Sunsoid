<?php
namespace App\Http\Controllers;

use App\Models\CartItem;
use App\Models\Course;
use App\Models\Order;
use App\Models\OrderItem;
use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;

class CartController extends Controller
{
    public function index()
    {
        $cartItems = CartItem::with('course')
            ->where('user_id', Auth::id())
            ->get();

        return Inertia::render('Cart/Index', ['cartItems' => $cartItems]);
    }

    public function add(Course $course)
    {
        CartItem::updateOrCreate(
            ['user_id' => Auth::id(), 'course_id' => $course->id],
            ['quantity' => 1]
        );

        return redirect()->back();
    }

    public function remove($id)
    {
        CartItem::where('id', $id)->delete();
        return redirect()->back();
    }

    public function update($id)
    {
        $quantity = request('quantity', 1);
        $item = CartItem::find($id);

        if ($item) {
            $item->update(['quantity' => $quantity]);
        }

        return redirect()->back();
    }

    // ✅ Checkout page
    public function checkout()
    {
        $cartItems = CartItem::with('course')
            ->where('user_id', Auth::id())
            ->get();

        return Inertia::render('Cart/Checkout', [
            'cartItems' => $cartItems
        ]);
    }

    // ✅ Place order action
    public function placeOrder()
    {
        $user = Auth::user();
        $cartItems = CartItem::with('course')
            ->where('user_id', $user->id)
            ->get();

        if ($cartItems->isEmpty()) {
            return redirect()->back()->with('error', 'Your cart is empty!');
        }

        // Create Order
        $order = Order::create([
            'user_id' => $user->id,
            'total'   => $cartItems->sum(fn($item) => $item->course->price * $item->quantity),
            'status'  => 'pending',
        ]);

        // Create Order Items
        foreach ($cartItems as $cartItem) {
            OrderItem::create([
                'order_id'  => $order->id,
                'course_id' => $cartItem->course_id,
                'quantity'  => $cartItem->quantity,
                'price'     => $cartItem->course->price,
            ]);
        }

        // Clear cart
        CartItem::where('user_id', $user->id)->delete();

        return redirect()->route('orders.show', $order->id)
            ->with('success', 'Order placed successfully!');
    }
}
