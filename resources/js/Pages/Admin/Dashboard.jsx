import AdminLayout from '@/Layouts/AdminLayout';
import {
    Users,
    BookOpen,
    ShoppingCart,
    MessageSquare,
    TrendingUp,
    TrendingDown,
    DollarSign,
    Activity,
    Eye,
    Clock,
    Star,
    ArrowUpRight,
    ArrowDownRight,
    MoreHorizontal
} from 'lucide-react';

export default function Dashboard({ stats, recentOrders, topCourses, totalContacts, recentActivity }) {
    const getStatusColor = (status) => {
        switch (status) {
            case 'completed': return 'bg-green-100 text-green-800';
            case 'pending': return 'bg-yellow-100 text-yellow-800';
            case 'failed': return 'bg-red-100 text-red-800';
            default: return 'bg-gray-100 text-gray-800';
        }
    };

    const getActivityIcon = (type) => {
        switch (type) {
            case 'course_completed': return 'bg-green-500';
            case 'course_published': return 'bg-blue-500';
            case 'review_added': return 'bg-purple-500';
            default: return 'bg-gray-500';
        }
    };

    return (
        <AdminLayout>
            <div className="space-y-8">
                {/* Header */}
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
                    <div>
                        <h1 className="text-3xl font-bold text-slate-900">Dashboard Overview</h1>
                        <p className="text-slate-600 mt-1">Welcome back! Here's what's happening with your platform.</p>
                    </div>
                    <div className="mt-4 sm:mt-0 flex space-x-3">
                        <button className="px-4 py-2 bg-white border border-slate-200 rounded-lg text-slate-700 hover:bg-slate-50 transition-colors">
                            Export Report
                        </button>
                        <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
                            View Analytics
                        </button>
                    </div>
                </div>

                {/* Stats Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {stats.map((stat, index) => (
                        <div key={index} className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 hover:shadow-md transition-shadow">
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-sm font-medium text-slate-600">{stat.name}</p>
                                    <p className="text-2xl font-bold text-slate-900 mt-1">{stat.value}</p>
                                    <div className="flex items-center mt-2">
                                        {stat.changeType === 'increase' ? (
                                            <ArrowUpRight className="w-4 h-4 text-green-500 mr-1" />
                                        ) : (
                                            <ArrowDownRight className="w-4 h-4 text-red-500 mr-1" />
                                        )}
                                        <span className={`text-sm font-medium ${stat.changeType === 'increase' ? 'text-green-600' : 'text-red-600'}`}>
                                            {stat.change}
                                        </span>
                                        <span className="text-sm text-slate-500 ml-1">from last month</span>
                                    </div>
                                </div>
                                <div className={`p-3 rounded-xl ${stat.bgColor}`}>
                                    <DollarSign className={`w-6 h-6 ${stat.color}`} />
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Recent Orders */}
                    <div className="lg:col-span-2">
                        <div className="bg-white rounded-xl shadow-sm border border-slate-200">
                            <div className="p-6 border-b border-slate-200">
                                <div className="flex items-center justify-between">
                                    <h2 className="text-lg font-semibold text-slate-900">Recent Orders</h2>
                                    <button className="text-sm text-blue-600 hover:text-blue-800 font-medium">
                                        View all
                                    </button>
                                </div>
                            </div>
                            <div className="divide-y divide-slate-200">
                                {recentOrders.map((order) => (
                                    <div key={order.id} className="p-6 hover:bg-slate-50 transition-colors">
                                        <div className="flex items-center justify-between">
                                            <div className="flex items-center space-x-4">
                                                <div>
                                                    <p className="font-medium text-slate-900">{order.customer}</p>
                                                    <p className="text-sm text-slate-600">{order.course}</p>
                                                </div>
                                            </div>
                                            <div className="text-right">
                                                <p className="font-medium text-slate-900">{order.amount}</p>
                                                <span className={`inline-flex px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(order.status)}`}>
                                                    {order.status}
                                                </span>
                                            </div>
                                        </div>
                                        <div className="flex items-center justify-between mt-3">
                                            <span className="text-sm text-slate-500">{order.time}</span>
                                            <button className="p-1 text-slate-400 hover:text-slate-600">
                                                <MoreHorizontal className="w-4 h-4" />
                                            </button>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Top Courses */}
                    <div>
                        <div className="bg-white rounded-xl shadow-sm border border-slate-200">
                            <div className="p-6 border-b border-slate-200">
                                <h2 className="text-lg font-semibold text-slate-900">Top Courses</h2>
                            </div>
                            <div className="p-6 space-y-4">
                                {topCourses.map((course, index) => (
                                    <div key={index} className="flex items-center space-x-4">
                                        <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-indigo-500 rounded-lg flex items-center justify-center text-white font-bold text-sm">
                                            {index + 1}
                                        </div>
                                        <div className="flex-1 min-w-0">
                                            <p className="text-sm font-medium text-slate-900 truncate">{course.name}</p>
                                            <div className="flex items-center space-x-4 mt-1">
                                                <span className="text-xs text-slate-500">{course.students} students</span>
                                                <span className="text-xs text-slate-500">{course.revenue}</span>
                                            </div>
                                        </div>
                                        <div className="flex items-center">
                                            <Star className="w-4 h-4 text-yellow-400 fill-current" />
                                            <span className="text-sm text-slate-600 ml-1">{course.rating}</span>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Quick Actions */}
                        <div className="mt-6 bg-white rounded-xl shadow-sm border border-slate-200">
                            <div className="p-6 border-b border-slate-200">
                                <h2 className="text-lg font-semibold text-slate-900">Quick Actions</h2>
                            </div>
                            <div className="p-6 space-y-3">
                                <button className="w-full flex items-center justify-between p-3 bg-blue-50 hover:bg-blue-100 rounded-lg transition-colors">
                                    <div className="flex items-center space-x-3">
                                        <BookOpen className="w-5 h-5 text-blue-600" />
                                        <span className="text-sm font-medium text-blue-900">Add New Course</span>
                                    </div>
                                    <ArrowUpRight className="w-4 h-4 text-blue-600" />
                                </button>
                                <button className="w-full flex items-center justify-between p-3 bg-green-50 hover:bg-green-100 rounded-lg transition-colors">
                                    <div className="flex items-center space-x-3">
                                        <Users className="w-5 h-5 text-green-600" />
                                        <span className="text-sm font-medium text-green-900">Manage Users</span>
                                    </div>
                                    <ArrowUpRight className="w-4 h-4 text-green-600" />
                                </button>
                                <button className="w-full flex items-center justify-between p-3 bg-purple-50 hover:bg-purple-100 rounded-lg transition-colors">
                                    <div className="flex items-center space-x-3">
                                        <Activity className="w-5 h-5 text-purple-600" />
                                        <span className="text-sm font-medium text-purple-900">View Analytics</span>
                                    </div>
                                    <ArrowUpRight className="w-4 h-4 text-purple-600" />
                                </button>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Activity Feed */}
                <div className="bg-white rounded-xl shadow-sm border border-slate-200">
                    <div className="p-6 border-b border-slate-200">
                        <h2 className="text-lg font-semibold text-slate-900">Recent Activity</h2>
                    </div>
                    <div className="p-6">
                        <div className="space-y-4">
                            {recentActivity.map((activity, index) => (
                                <div key={index} className="flex items-start space-x-4">
                                    <div className={`w-2 h-2 rounded-full mt-2 ${getActivityIcon(activity.type)}`}></div>
                                    <div className="flex-1">
                                        <p className="text-sm text-slate-900">{activity.message}</p>
                                        <p className="text-xs text-slate-500 mt-1">{activity.time}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </AdminLayout>
    );
}
