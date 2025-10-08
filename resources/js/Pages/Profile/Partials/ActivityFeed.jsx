    import { BookOpen, Award, Clock, MessageCircle, Bell, CheckCircle, Play, Star } from "lucide-react";
import { Link } from "@inertiajs/react";

export default function ActivityFeed({ activities, notifications }) {
    const getActivityIcon = (type) => {
        switch (type) {
            case 'course_completed':
                return <CheckCircle className="h-5 w-5 text-green-500" />;
            case 'course_started':
                return <Play className="h-5 w-5 text-blue-500" />;
            case 'certificate_earned':
                return <Award className="h-5 w-5 text-yellow-500" />;
            case 'lesson_completed':
                return <BookOpen className="h-5 w-5 text-indigo-500" />;
            case 'streak_achieved':
                return <Star className="h-5 w-5 text-orange-500" />;
            case 'comment':
                return <MessageCircle className="h-5 w-5 text-purple-500" />;
            default:
                return <Bell className="h-5 w-5 text-gray-500" />;
        }
    };

    const formatTimeAgo = (date) => {
        const now = new Date();
        const activityDate = new Date(date);
        const diffInHours = Math.floor((now - activityDate) / (1000 * 60 * 60));

        if (diffInHours < 1) return 'Just now';
        if (diffInHours < 24) return `${diffInHours}h ago`;
        const diffInDays = Math.floor(diffInHours / 24);
        if (diffInDays < 7) return `${diffInDays}d ago`;
        return activityDate.toLocaleDateString();
    };

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Recent Activity</h2>
                <Link
                    href="/activity"
                    className="text-indigo-600 dark:text-indigo-400 hover:text-indigo-700 dark:hover:text-indigo-300 font-medium transition-colors duration-300"
                >
                    View All →
                </Link>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Activity Feed */}
                <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg border border-gray-100 dark:border-gray-700">
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
                        <Clock className="h-5 w-5 text-indigo-500" />
                        Activity Feed
                    </h3>

                    {activities && activities.length > 0 ? (
                        <div className="space-y-4">
                            {activities.map((activity, index) => (
                                <div
                                    key={index}
                                    className="flex items-start gap-3 p-3 rounded-xl hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors duration-300"
                                >
                                    <div className="p-2 bg-gray-100 dark:bg-gray-700 rounded-lg">
                                        {getActivityIcon(activity.type)}
                                    </div>
                                    <div className="flex-1 min-w-0">
                                        <p className="text-sm text-gray-900 dark:text-white font-medium">
                                            {activity.title}
                                        </p>
                                        <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                                            {activity.description}
                                        </p>
                                        <p className="text-xs text-gray-400 dark:text-gray-500 mt-1">
                                            {formatTimeAgo(activity.created_at)}
                                        </p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <div className="text-center py-8">
                            <Clock className="h-12 w-12 text-gray-300 dark:text-gray-600 mx-auto mb-3" />
                            <p className="text-gray-500 dark:text-gray-400">No recent activity. Start learning to see your progress here!</p>
                            <Link
                                href="/courses"
                                className="inline-flex items-center gap-2 mt-3 text-indigo-600 dark:text-indigo-400 hover:text-indigo-700 dark:hover:text-indigo-300 font-medium transition-colors duration-300"
                            >
                                Browse Courses →
                            </Link>
                        </div>
                    )}
                </div>

                {/* Notifications */}
                <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg border border-gray-100 dark:border-gray-700">
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
                        <Bell className="h-5 w-5 text-purple-500" />
                        Notifications
                    </h3>

                    {notifications && notifications.length > 0 ? (
                        <div className="space-y-3">
                            {notifications.map((notification, index) => (
                                <div
                                    key={index}
                                    className={`p-3 rounded-xl border-l-4 transition-all duration-300 ${
                                        notification.read
                                            ? 'bg-gray-50 dark:bg-gray-700/50 border-l-gray-300 dark:border-l-gray-600'
                                            : 'bg-blue-50 dark:bg-blue-900/20 border-l-blue-500'
                                    }`}
                                >
                                    <div className="flex items-start justify-between">
                                        <div className="flex-1">
                                            <p className={`text-sm font-medium ${
                                                notification.read
                                                    ? 'text-gray-700 dark:text-gray-300'
                                                    : 'text-gray-900 dark:text-white'
                                            }`}>
                                                {notification.title}
                                            </p>
                                            <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                                                {notification.message}
                                            </p>
                                            <p className="text-xs text-gray-400 dark:text-gray-500 mt-1">
                                                {formatTimeAgo(notification.created_at)}
                                            </p>
                                        </div>
                                        {!notification.read && (
                                            <div className="w-2 h-2 bg-blue-500 rounded-full ml-2"></div>
                                        )}
                                    </div>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <div className="text-center py-8">
                            <Bell className="h-12 w-12 text-gray-300 dark:text-gray-600 mx-auto mb-3" />
                            <p className="text-gray-500 dark:text-gray-400">No new notifications</p>
                        </div>
                    )}

                    {notifications && notifications.length > 0 && (
                        <div className="mt-4 pt-4 border-t border-gray-200 dark:border-gray-700">
                            <button className="w-full text-sm text-indigo-600 dark:text-indigo-400 hover:text-indigo-700 dark:hover:text-indigo-300 font-medium transition-colors duration-300">
                                Mark all as read
                            </button>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
