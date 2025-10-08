import { Award, Download, Eye, Star, Trophy, Medal, Target, Flame } from "lucide-react";
import { Link } from "@inertiajs/react";

export default function AchievementGallery({ achievements, certificates }) {
    const achievementIcons = {
        beginner: <Star className="h-6 w-6" />,
        intermediate: <Medal className="h-6 w-6" />,
        advanced: <Trophy className="h-6 w-6" />,
        streak: <Flame className="h-6 w-6" />,
        perfect: <Target className="h-6 w-6" />,
    };

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Achievements & Certificates</h2>
                <Link
                    href="/certificates"
                    className="text-indigo-600 dark:text-indigo-400 hover:text-indigo-700 dark:hover:text-indigo-300 font-medium transition-colors duration-300"
                >
                    View All →
                </Link>
            </div>

            {/* Achievement Badges */}
            <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg border border-gray-100 dark:border-gray-700">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
                    <Award className="h-5 w-5 text-yellow-500" />
                    Achievement Badges
                </h3>

                {achievements && achievements.length > 0 ? (
                    <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
                        {achievements.map((achievement, index) => (
                            <div
                                key={index}
                                className="group relative bg-gradient-to-br from-yellow-50 to-orange-50 dark:from-yellow-900/20 dark:to-orange-900/20 rounded-2xl p-4 text-center border border-yellow-200 dark:border-yellow-800 hover:shadow-lg transition-all duration-300"
                            >
                                <div className="text-yellow-600 dark:text-yellow-400 mb-2 flex justify-center">
                                    {achievementIcons[achievement.type] || <Award className="h-8 w-8" />}
                                </div>
                                <h4 className="font-semibold text-gray-900 dark:text-white text-sm mb-1">
                                    {achievement.title}
                                </h4>
                                <p className="text-xs text-gray-600 dark:text-gray-300">
                                    {achievement.description}
                                </p>
                                <div className="absolute top-2 right-2 bg-yellow-500 text-white text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                                    {achievement.level || index + 1}
                                </div>
                            </div>
                        ))}
                    </div>
                ) : (
                    <div className="text-center py-8">
                        <Award className="h-12 w-12 text-gray-300 dark:text-gray-600 mx-auto mb-3" />
                        <p className="text-gray-500 dark:text-gray-400">No achievements yet. Start learning to earn badges!</p>
                        <Link
                            href="/courses"
                            className="inline-flex items-center gap-2 mt-3 text-indigo-600 dark:text-indigo-400 hover:text-indigo-700 dark:hover:text-indigo-300 font-medium transition-colors duration-300"
                        >
                            Browse Courses →
                        </Link>
                    </div>
                )}
            </div>

            {/* Recent Certificates */}
            <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg border border-gray-100 dark:border-gray-700">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
                    <Trophy className="h-5 w-5 text-purple-500" />
                    Recent Certificates
                </h3>

                {certificates && certificates.length > 0 ? (
                    <div className="space-y-4">
                        {certificates.slice(0, 3).map((certificate, index) => (
                            <div
                                key={index}
                                className="flex items-center justify-between p-4 bg-gradient-to-r from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20 rounded-xl border border-purple-200 dark:border-purple-800"
                            >
                                <div className="flex items-center gap-4">
                                    <div className="p-3 bg-gradient-to-r from-purple-500 to-pink-500 rounded-xl text-white">
                                        <Award className="h-6 w-6" />
                                    </div>
                                    <div>
                                        <h4 className="font-semibold text-gray-900 dark:text-white">
                                            {certificate.title}
                                        </h4>
                                        <p className="text-sm text-gray-600 dark:text-gray-300">
                                            Earned on {new Date(certificate.earned_date).toLocaleDateString()}
                                        </p>
                                    </div>
                                </div>

                                <div className="flex items-center gap-2">
                                    <button className="p-2 text-gray-400 hover:text-blue-500 hover:bg-blue-50 dark:hover:bg-blue-900/20 rounded-lg transition-all duration-300">
                                        <Eye className="h-4 w-4" />
                                    </button>
                                    <button className="p-2 text-gray-400 hover:text-green-500 hover:bg-green-50 dark:hover:bg-green-900/20 rounded-lg transition-all duration-300">
                                        <Download className="h-4 w-4" />
                                    </button>
                                </div>
                            </div>
                        ))}

                        {certificates.length > 3 && (
                            <div className="text-center pt-4">
                                <Link
                                    href="/certificates"
                                    className="inline-flex items-center gap-2 text-indigo-600 dark:text-indigo-400 hover:text-indigo-700 dark:hover:text-indigo-300 font-medium transition-colors duration-300"
                                >
                                    View All Certificates →
                                </Link>
                            </div>
                        )}
                    </div>
                ) : (
                    <div className="text-center py-8">
                        <Trophy className="h-12 w-12 text-gray-300 dark:text-gray-600 mx-auto mb-3" />
                        <p className="text-gray-500 dark:text-gray-400">No certificates yet. Complete courses to earn certificates!</p>
                        <Link
                            href="/courses"
                            className="inline-flex items-center gap-2 mt-3 text-indigo-600 dark:text-indigo-400 hover:text-indigo-700 dark:hover:text-indigo-300 font-medium transition-colors duration-300"
                        >
                            Start Learning →
                        </Link>
                    </div>
                )}
            </div>
        </div>
    );
}
