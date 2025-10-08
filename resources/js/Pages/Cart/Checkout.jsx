import { usePage, router } from '@inertiajs/react';
import AppLayout from '@/Layouts/AppLayout';
import { ShoppingCart, CheckCircle, Trash2, Plus, Minus } from 'lucide-react';
import { useState } from 'react';

export default function Checkout() {
    const { cartItems: initialItems } = usePage().props;
    const [cartItems, setCartItems] = useState(initialItems);

    const handlePlaceOrder = () => {
        router.post('/checkout/place-order');
    };

    const handleQuantityChange = (id, delta) => {
        setCartItems(prev =>
            prev.map(item =>
                item.id === id
                    ? { ...item, quantity: Math.max(1, item.quantity + delta) }
                    : item
            )
        );
    };

    const handleRemoveItem = (id) => {
        setCartItems(prev => prev.filter(item => item.id !== id));
    };

    const total = cartItems.reduce((sum, item) => sum + item.course.price * item.quantity, 0);

    return (
        <AppLayout>
            <div className="max-w-6xl mx-auto px-6 py-20 grid md:grid-cols-3 gap-12">
                
                {/* Cart Items */}
                <div className="md:col-span-2 space-y-8">
                    <h1 className="text-4xl md:text-5xl font-extrabold mb-8 flex items-center gap-3 text-gray-900 dark:text-white">
                        <ShoppingCart size={36} className="text-indigo-600" />
                        Your Cart
                    </h1>

                    {cartItems.length === 0 && (
                        <div className="bg-yellow-50 dark:bg-yellow-900 border-l-4 border-yellow-400 text-yellow-800 dark:text-yellow-300 p-6 rounded-2xl text-center font-medium shadow-lg">
                            Your cart is empty. 🛒
                        </div>
                    )}

                    {cartItems.map(item => (
                        <div
                            key={item.id}
                            className="flex justify-between items-center bg-white dark:bg-gray-800 p-6 rounded-3xl shadow-xl hover:shadow-2xl transition transform hover:-translate-y-1 group"
                        >
                            <div className="flex items-center gap-5">
                                <img
                                    src={item.course.image}
                                    alt={item.course.title}
                                    className="w-28 h-28 md:w-36 md:h-36 object-cover rounded-xl shadow-md group-hover:scale-105 transition-transform duration-300"
                                />
                                <div className="flex flex-col gap-2">
                                    <h3 className="text-xl md:text-2xl font-semibold text-gray-900 dark:text-white">
                                        {item.course.title}
                                    </h3>
                                    <p className="text-gray-500 dark:text-gray-300 text-sm md:text-base">
                                        ${item.course.price.toFixed(2)}
                                    </p>
                                    <div className="flex items-center gap-2 mt-2">
                                        {/* Quantity */}
                                        <button
                                            onClick={() => handleQuantityChange(item.id, -1)}
                                            className="p-2 bg-gray-100 dark:bg-gray-700 rounded-full hover:bg-gray-200 dark:hover:bg-gray-600 transition"
                                        >
                                            <Minus size={16} />
                                        </button>
                                        <span className="px-4 py-1 bg-gray-100 dark:bg-gray-700 rounded-lg font-medium">
                                            {item.quantity}
                                        </span>
                                        <button
                                            onClick={() => handleQuantityChange(item.id, 1)}
                                            className="p-2 bg-gray-100 dark:bg-gray-700 rounded-full hover:bg-gray-200 dark:hover:bg-gray-600 transition"
                                        >
                                            <Plus size={16} />
                                        </button>
                                        {/* Remove */}
                                        <button
                                            onClick={() => handleRemoveItem(item.id)}
                                            className="ml-4 text-red-600 hover:text-red-800 transition flex items-center gap-1"
                                        >
                                            <Trash2 size={16} /> Remove
                                        </button>
                                    </div>
                                </div>
                            </div>
                            <span className="text-2xl md:text-3xl font-bold text-indigo-600 dark:text-indigo-400">
                                ${(item.course.price * item.quantity).toFixed(2)}
                            </span>
                        </div>
                    ))}
                </div>

                {/* Premium Summary Panel */}
                {cartItems.length > 0 && (
                    <div className="md:col-span-1 flex flex-col gap-6 sticky top-24">
                        <div className="bg-gradient-to-b from-white dark:from-gray-800 to-gray-50 dark:to-gray-900 p-8 rounded-3xl shadow-2xl">
                            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white mb-6">
                                Order Summary
                            </h2>
                            <div className="flex justify-between text-gray-600 dark:text-gray-300 mb-2">
                                <span>Items ({cartItems.length})</span>
                                <span>${total.toFixed(2)}</span>
                            </div>
                            <div className="border-t border-gray-200 dark:border-gray-700 pt-4 flex justify-between items-center mb-6">
                                <span className="text-xl font-semibold text-gray-900 dark:text-white">Total</span>
                                <span className="text-3xl font-extrabold text-green-600 dark:text-green-400">
                                    ${total.toFixed(2)}
                                </span>
                            </div>

                            <button
                                onClick={handlePlaceOrder}
                                className="w-full flex items-center justify-center gap-3 px-10 py-4 bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-bold rounded-3xl shadow-2xl hover:scale-105 hover:shadow-xl transition transform duration-300"
                            >
                                <CheckCircle size={24} /> Place Order
                            </button>

                            <p className="text-center text-gray-500 dark:text-gray-400 text-sm mt-4">
                                🔒 Secure checkout powered by SSL encryption
                            </p>

                            <div className="mt-6 flex flex-col gap-3">
                                <span className="text-gray-600 dark:text-gray-400 text-sm font-medium">Payment Options:</span>
                                <div className="flex gap-4">
                                    <div className="flex-1 bg-indigo-50 dark:bg-gray-700 p-3 rounded-xl text-center cursor-pointer hover:bg-indigo-100 dark:hover:bg-gray-600 transition">
                                        Credit Card
                                    </div>
                                    <div className="flex-1 bg-purple-50 dark:bg-gray-700 p-3 rounded-xl text-center cursor-pointer hover:bg-purple-100 dark:hover:bg-gray-600 transition">
                                        PayPal
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </AppLayout>
    );
}
