import { usePage } from '@inertiajs/react';
import AppLayout from '@/Layouts/AppLayout';

export default function Cart() {
    const { cartItems } = usePage().props;
    const total = cartItems.reduce((sum, item) => sum + item.course.price * item.quantity, 0);

    return (
        <AppLayout>
            <div className="max-w-7xl mx-auto px-6 py-12">
                <h1 className="text-3xl font-bold mb-6">Your Cart</h1>

                {cartItems.length === 0 && <p>Your cart is empty.</p>}

                {cartItems.length > 0 && (
                    <div className="space-y-4">
                        {cartItems.map(item => (
                            <div key={item.id} className="flex justify-between items-center bg-white dark:bg-gray-800 p-4 rounded-2xl shadow">
                                <div>
                                    <h3 className="font-semibold text-gray-900 dark:text-white">{item.course.title}</h3>
                                    <p className="text-gray-600 dark:text-gray-300">${item.course.price} x {item.quantity}</p>
                                </div>
                                <form method="POST" action={`/cart/remove/${item.id}`}>
                                    <button className="px-3 py-1 bg-red-600 text-white rounded-lg hover:bg-red-700 transition">
                                        Remove
                                    </button>
                                </form>
                            </div>
                        ))}

                        <div className="text-right text-xl font-bold">
                            Total: ${total}
                        </div>

                        <div className="text-right">
                            <a href="/checkout" className="px-6 py-3 bg-indigo-600 text-white rounded-lg font-semibold hover:bg-indigo-700 transition">
                                Checkout
                            </a>
                        </div>
                    </div>
                )}
            </div>
        </AppLayout>
    );
}
