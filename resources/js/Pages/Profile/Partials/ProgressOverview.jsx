import { TrendingUp, BookOpen, Clock, Target, Award, Calendar } from "lucide-react";
import { Link } from "@inertiajs/react";

export default function ProgressOverview({ progress }) {
    const progressCards = [
        {
            title: "Current Courses",
            value: progress.currentCourses || 0,
            icon: <BookOpen className="h-6 w-6" />,
            color: "from-blue-500 to-indigo-600",
            bgColor: "from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/20",
            textColor: "text-blue-600 dark:text-blue-400",
            link: "/my-courses"
        },
        {
            title: "Hours This Week",
            value: progress.hoursThisWeek || 0,
            icon: <Clock className="h-6 w-6" />,
            color: "from-green-500 to-teal-600",
            bgColor: "from-green-50 to-teal-50 dark:from-green-900/20 dark:to-teal-900/20",
            textColor: "text-green-600 dark:text-green-400",
            link: "/progress"
        },
        {
            title: "Goals Completed",
            value: progress.goalsCompleted || 0,
            icon: <Target className="h-6 w-6" />,
            color: "from-purple-500 to-pink-600",
            bgColor: "from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20",
            textColor: "text-purple-600 dark:text-purple-400",
            link: "/goals"
        },
        {
            title: "Certificates",
            value: progress.certificates || 0,
            icon: <Award className="h-6 w-6" />,
            color: "from-yellow-500 to-orange-600",
            bgColor: "from-yellow-50 to-orange-50 dark:from-yellow-900/20 dark:to-orange-900/20",
            textColor: "text-yellow-600 dark:text-yellow-400",
            link: "/certificates"
        }
    ];

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Learning Progress</h2>
                <Link
                    href="/progress"
                    className="text-indigo-600 dark:text-indigo-400 hover:text-indigo-700 dark:hover:text-indigo-300 font-medium transition-colors duration-300"
                >
                    View Details →
                </Link>
            </div>

            {/* Progress Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {progressCards.map((card, index) => (
                    <Link
                        key={index}
                        href={card.link}
                        className="group bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 border border-gray-100 dark:border-gray-700"
                    >
                        <div className="flex items-center justify-between mb-4">
                            <div className={`p-3 rounded-2xl bg-gradient-to-r ${card.color} text-white shadow-lg`}>
                                {card.icon}
                            </div>
                            <TrendingUp className="h-5 w-5 text-gray-400 group-hover:text-green-500 transition-colors duration-300" />
                        </div>

                        <div className="space-y-2">
                            <h3 className="text-3xl font-bold text-gray-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors duration-300">
                                {card.value}
                            </h3>
                            <p className="text-sm text-gray-600 dark:text-gray-300 font-medium">
                                {card.title}
                            </p>
                        </div>

                        {/* Progress bar for visual appeal */}
                        <div className="mt-4">
                            <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                                <div
                                    className={`bg-gradient-to-r ${card.color} h-2 rounded-full transition-all duration-1000 ease-out`}
                                    style={{ width: `${Math.min((card.value / 10) * 100, 100)}%` }}
                                ></div>
                            </div>
                        </div>
                    </Link>
                ))}
            </div>

            {/* Quick Actions */}
            <div className="bg-gradient-to-r from-indigo-50 to-purple-50 dark:from-indigo-900/20 dark:to-purple-900/20 rounded-2xl p-6 border border-indigo-100 dark:border-indigo-800">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Quick Actions</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <Link
                        href="/courses"
                        className="flex items-center gap-3 p-4 bg-white dark:bg-gray-800 rounded-xl shadow-sm hover:shadow-md transition-all duration-300 group"
                    >
                        <BookOpen className="h-5 w-5 text-indigo-600 dark:text-indigo-400 group-hover:scale-110 transition-transform duration-300" />
                        <span className="font-medium text-gray-900 dark:text-white">Browse Courses</span>
                    </Link>
                    <Link
                        href="/live-classes"
                        className="flex items-center gap-3 p-4 bg-white dark:bg-gray-800 rounded-xl shadow-sm hover:shadow-md transition-all duration-300 group"
                    >
                        <Calendar className="h-5 w-5 text-green-600 dark:text-green-400 group-hover:scale-110 transition-transform duration-300" />
                        <span className="font-medium text-gray-900 dark:text-white">Join Live Class</span>
                    </Link>
                    <Link
                        href="/certificates"
                        className="flex items-center gap-3 p-4 bg-white dark:bg-gray-800 rounded-xl shadow-sm hover:shadow-md transition-all duration-300 group"
                    >
                        <Award className="h-5 w-5 text-yellow-600 dark:text-yellow-400 group-hover:scale-110 transition-transform duration-300" />
                        <span className="font-medium text-gray-900 dark:text-white">View Certificates</span>
                    </Link>
                </div>
            </div>
        </div>
    );
}
