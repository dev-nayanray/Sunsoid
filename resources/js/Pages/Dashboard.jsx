import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, usePage } from '@inertiajs/react';

export default function Dashboard() {
    const { auth } = usePage().props;

    return (
        <AuthenticatedLayout
            header={
                <h2 className="text-2xl font-bold leading-tight text-gray-900 dark:text-gray-100">
                    Dashboard
                </h2>
            }
        >
            <Head title="Dashboard" />

            <div className="py-10">
                <div className="mx-auto max-w-7xl sm:px-6 lg:px-8 space-y-6">

                    {/* Profile Section */}
                    <div className="bg-white dark:bg-gray-900 shadow-sm sm:rounded-2xl p-6 flex items-center gap-6">
                        {/* Avatar */}
                        <div className="flex-shrink-0">
                            <img
                                src={`https://ui-avatars.com/api/?name=${auth.user.name}&background=random`}
                                alt={auth.user.name}
                                className="w-20 h-20 rounded-full border-4 border-indigo-500 shadow-md"
                            />
                        </div>

                        {/* User Info */}
                        <div className="flex-1">
                            <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100">
                                {auth.user.name}
                            </h3>
                            <p className="text-gray-600 dark:text-gray-400">{auth.user.email}</p>
                            <p className="mt-1 text-sm text-indigo-600 font-medium">
                                {auth.user.role || 'Customer'}
                            </p>
                        </div>

                        {/* Actions */}
                        <div className="flex gap-3">
                            <a
                                href="/profile"
                                className="px-4 py-2 rounded-xl bg-indigo-600 text-white text-sm font-medium hover:bg-indigo-700 transition"
                            >
                                My Profile
                            </a>
                            <a
                                href="/orders"
                                className="px-4 py-2 rounded-xl bg-gray-100 text-gray-800 text-sm font-medium hover:bg-gray-200 transition"
                            >
                                My Orders
                            </a>
                        </div>
                    </div>

                    {/* Ecommerce Stats */}
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                        <div className="bg-white dark:bg-gray-900 p-6 rounded-2xl shadow-sm">
                            <h4 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
                                Orders
                            </h4>
                            <p className="mt-2 text-2xl font-bold text-indigo-600">12</p>
                            <p className="text-sm text-gray-500">Total this month</p>
                        </div>

                        <div className="bg-white dark:bg-gray-900 p-6 rounded-2xl shadow-sm">
                            <h4 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
                                Wishlist
                            </h4>
                            <p className="mt-2 text-2xl font-bold text-pink-500">8</p>
                            <p className="text-sm text-gray-500">Saved items</p>
                        </div>

                        <div className="bg-white dark:bg-gray-900 p-6 rounded-2xl shadow-sm">
                            <h4 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
                                Cart
                            </h4>
                            <p className="mt-2 text-2xl font-bold text-green-600">3</p>
                            <p className="text-sm text-gray-500">Items in cart</p>
                        </div>

                        <div className="bg-white dark:bg-gray-900 p-6 rounded-2xl shadow-sm">
                            <h4 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
                                Spent
                            </h4>
                            <p className="mt-2 text-2xl font-bold text-yellow-500">$1,240</p>
                            <p className="text-sm text-gray-500">This year</p>
                        </div>
                    </div>

                    {/* Recent Orders */}
                    <div className="bg-white dark:bg-gray-900 shadow-sm sm:rounded-2xl p-6">
                        <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-4">
                            Recent Orders
                        </h3>
                        <table className="w-full text-sm text-left text-gray-500 dark:text-gray-400">
                            <thead className="text-xs uppercase bg-gray-50 dark:bg-gray-800 text-gray-700 dark:text-gray-300">
                                <tr>
                                    <th className="px-4 py-3">Order ID</th>
                                    <th className="px-4 py-3">Date</th>
                                    <th className="px-4 py-3">Status</th>
                                    <th className="px-4 py-3">Total</th>
                                    <th className="px-4 py-3">Action</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr className="border-b dark:border-gray-700">
                                    <td className="px-4 py-3">#1001</td>
                                    <td className="px-4 py-3">Sep 20, 2025</td>
                                    <td className="px-4 py-3 text-green-600 font-medium">Completed</td>
                                    <td className="px-4 py-3">$250</td>
                                    <td className="px-4 py-3">
                                        <a href="/orders/1001" className="text-indigo-600 hover:underline">
                                            View
                                        </a>
                                    </td>
                                </tr>
                                <tr className="border-b dark:border-gray-700">
                                    <td className="px-4 py-3">#1002</td>
                                    <td className="px-4 py-3">Sep 19, 2025</td>
                                    <td className="px-4 py-3 text-yellow-600 font-medium">Pending</td>
                                    <td className="px-4 py-3">$120</td>
                                    <td className="px-4 py-3">
                                        <a href="/orders/1002" className="text-indigo-600 hover:underline">
                                            View
                                        </a>
                                    </td>
                                </tr>
                                <tr>
                                    <td className="px-4 py-3">#1003</td>
                                    <td className="px-4 py-3">Sep 18, 2025</td>
                                    <td className="px-4 py-3 text-red-600 font-medium">Canceled</td>
                                    <td className="px-4 py-3">$80</td>
                                    <td className="px-4 py-3">
                                        <a href="/orders/1003" className="text-indigo-600 hover:underline">
                                            View
                                        </a>
                                    </td>
                                </tr>
                            </tbody>
                        </table>
                    </div>

                </div>
            </div>
        </AuthenticatedLayout>
    );
}
