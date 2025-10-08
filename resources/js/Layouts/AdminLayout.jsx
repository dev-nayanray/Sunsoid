import { Link, usePage } from '@inertiajs/react';
import {
    LayoutDashboard,
    BookOpen,
    ShoppingCart,
    MessageSquare,
    Users,
    Settings,
    Bell,
    Search,
    Menu,
    X,
    LogOut,
    User,
    TrendingUp,
    Activity
} from 'lucide-react';
import { useState } from 'react';

export default function AdminLayout({ children }) {
    const [sidebarOpen, setSidebarOpen] = useState(false);
    const { auth } = usePage().props;

    const navigation = [
        { name: 'Dashboard', href: '/admin/dashboard', icon: LayoutDashboard, current: true },
        { name: 'Courses', href: '/admin/courses', icon: BookOpen, current: false },
        { name: 'Orders', href: '/admin/orders', icon: ShoppingCart, current: false },
        { name: 'Contacts', href: '/admin/contacts', icon: MessageSquare, current: false },
        { name: 'Users', href: '/admin/users', icon: Users, current: false },
        { name: 'Analytics', href: '/admin/analytics', icon: TrendingUp, current: false },
        { name: 'Settings', href: '/admin/settings', icon: Settings, current: false },
    ];

    return (
        <div className="min-h-screen bg-slate-50 flex">
            {/* Mobile sidebar backdrop */}
            {sidebarOpen && (
                <div className="fixed inset-0 z-40 lg:hidden" onClick={() => setSidebarOpen(false)}>
                    <div className="fixed inset-0 bg-gray-600 bg-opacity-75 transition-opacity" />
                </div>
            )}

            {/* Sidebar */}
            <div className={`
                fixed inset-y-0 left-0 z-50 w-64 bg-white shadow-xl transform transition-transform duration-300 ease-in-out
                ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}
                lg:translate-x-0 lg:static lg:inset-0 flex flex-col
            `}>
                {/* Sidebar Header */}
                <div className="flex items-center justify-between h-16 px-6 border-b border-slate-200 flex-shrink-0">
                    <div className="flex items-center space-x-3">
                        <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-xl flex items-center justify-center">
                            <Activity className="w-6 h-6 text-white" />
                        </div>
                        <div>
                            <h1 className="text-lg font-bold text-slate-800">Ailio Admin</h1>
                            <p className="text-xs text-slate-500">Enterprise Panel</p>
                        </div>
                    </div>
                    <button
                        onClick={() => setSidebarOpen(false)}
                        className="lg:hidden p-2 rounded-md text-slate-400 hover:text-slate-600 hover:bg-slate-100"
                    >
                        <X className="w-5 h-5" />
                    </button>
                </div>

                {/* Navigation */}
                <nav className="mt-8 px-4 flex-1 overflow-y-auto">
                    <div className="space-y-2">
                        {navigation.map((item) => (
                            <Link
                                key={item.name}
                                href={item.href}
                                className={`group flex items-center px-3 py-2.5 text-sm font-medium rounded-xl transition-all duration-200 ${
                                    item.current
                                        ? 'bg-blue-50 text-blue-700 border-r-2 border-blue-600'
                                        : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                                }`}
                            >
                                <item.icon className={`w-5 h-5 mr-3 ${item.current ? 'text-blue-600' : 'text-slate-400 group-hover:text-slate-600'}`} />
                                {item.name}
                            </Link>
                        ))}
                    </div>
                </nav>

                {/* User Profile Section */}
                <div className="p-4 border-t border-slate-200 flex-shrink-0">
                    <div className="flex items-center space-x-3 p-3 bg-slate-50 rounded-xl">
                        <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-indigo-500 rounded-full flex items-center justify-center">
                            <User className="w-5 h-5 text-white" />
                        </div>
                        <div className="flex-1 min-w-0">
                            <p className="text-sm font-medium text-slate-800 truncate">
                                {auth.user?.name || 'Admin User'}
                            </p>
                            <p className="text-xs text-slate-500 truncate">
                                {auth.user?.email || 'admin@ailio.com'}
                            </p>
                        </div>
                        <Link
                            href="/logout"
                            method="post"
                            className="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                        >
                            <LogOut className="w-4 h-4" />
                        </Link>
                    </div>
                </div>
            </div>

            {/* Main Content */}
            <div className="flex-1 flex flex-col min-w-0 lg:ml-0">
                {/* Top Header */}
                <header className="bg-white shadow-sm border-b border-slate-200 flex-shrink-0">
                    <div className="flex items-center justify-between h-16 px-4 sm:px-6 lg:px-8">
                        <div className="flex items-center">
                            <button
                                onClick={() => setSidebarOpen(true)}
                                className="lg:hidden p-2 rounded-md text-slate-400 hover:text-slate-600 hover:bg-slate-100"
                            >
                                <Menu className="w-5 h-5" />
                            </button>
                            <div className="ml-4 lg:ml-0">
                                <h1 className="text-xl font-semibold text-slate-800">Admin Dashboard</h1>
                                <p className="text-sm text-slate-500">Manage your platform efficiently</p>
                            </div>
                        </div>

                        <div className="flex items-center space-x-4">
                            {/* Search */}
                            <div className="relative hidden sm:block">
                                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 w-4 h-4" />
                                <input
                                    type="text"
                                    placeholder="Search..."
                                    className="pl-10 pr-4 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                />
                            </div>

                            {/* Notifications */}
                            <button className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-lg relative">
                                <Bell className="w-5 h-5" />
                                <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
                            </button>

                            {/* User Menu */}
                            <div className="relative">
                                <button className="flex items-center space-x-2 p-2 rounded-lg hover:bg-slate-100">
                                    <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-indigo-500 rounded-full flex items-center justify-center">
                                        <User className="w-4 h-4 text-white" />
                                    </div>
                                    <span className="text-sm font-medium text-slate-700 hidden sm:block">
                                        {auth.user?.name || 'Admin'}
                                    </span>
                                </button>
                            </div>
                        </div>
                    </div>
                </header>

                {/* Page Content */}
                <main className="flex-1 p-4 sm:p-6 lg:p-8 overflow-auto">
                    <div className="max-w-full">
                        {children}
                    </div>
                </main>
            </div>
        </div>
    );
}
