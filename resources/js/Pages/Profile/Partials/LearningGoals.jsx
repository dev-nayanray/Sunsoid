import { Target, Plus, CheckCircle, Circle, Calendar, TrendingUp } from "lucide-react";
import { Link } from "@inertiajs/react";
import { useState } from "react";

export default function LearningGoals({ goals }) {
    const [newGoal, setNewGoal] = useState("");

    const goalCategories = [
        { id: 'jlpt', name: 'JLPT Certification', color: 'from-blue-500 to-indigo-600' },
        { id: 'vocabulary', name: 'Vocabulary', color: 'from-green-500 to-teal-600' },
        { id: 'grammar', name: 'Grammar', color: 'from-purple-500 to-pink-600' },
        { id: 'conversation', name: 'Conversation', color: 'from-yellow-500 to-orange-600' },
        { id: 'kanji', name: 'Kanji', color: 'from-red-500 to-pink-600' },
    ];

    const completedGoals = goals?.filter(goal => goal.completed) || [];
    const activeGoals = goals?.filter(goal => !goal.completed) || [];

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Learning Goals</h2>
                <Link
                    href="/goals"
                    className="text-indigo-600 dark:text-indigo-400 hover:text-indigo-700 dark:hover:text-indigo-300 font-medium transition-colors duration-300"
                >
                    Manage Goals →
                </Link>
            </div>

            {/* Goal Statistics */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="bg-gradient-to-r from-green-50 to-emerald-50 dark:from-green-900/20 dark:to-emerald-900/20 rounded-2xl p-6 border border-green-200 dark:border-green-800">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm font-medium text-green-700 dark:text-green-300">Completed</p>
                            <p className="text-3xl font-bold text-green-800 dark:text-green-200">{completedGoals.length}</p>
                        </div>
                        <CheckCircle className="h-8 w-8 text-green-600 dark:text-green-400" />
                    </div>
                </div>

                <div className="bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/20 rounded-2xl p-6 border border-blue-200 dark:border-blue-800">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm font-medium text-blue-700 dark:text-blue-300">In Progress</p>
                            <p className="text-3xl font-bold text-blue-800 dark:text-blue-200">{activeGoals.length}</p>
                        </div>
                        <Target className="h-8 w-8 text-blue-600 dark:text-blue-400" />
                    </div>
                </div>

                <div className="bg-gradient-to-r from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20 rounded-2xl p-6 border border-purple-200 dark:border-purple-800">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm font-medium text-purple-700 dark:text-purple-300">Success Rate</p>
                            <p className="text-3xl font-bold text-purple-800 dark:text-purple-200">
                                {goals?.length > 0 ? Math.round((completedGoals.length / goals.length) * 100) : 0}%
                            </p>
                        </div>
                        <TrendingUp className="h-8 w-8 text-purple-600 dark:text-purple-400" />
                    </div>
                </div>
            </div>

            {/* Active Goals */}
            <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg border border-gray-100 dark:border-gray-700">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
                    <Target className="h-5 w-5 text-indigo-500" />
                    Active Goals
                </h3>

                {activeGoals.length > 0 ? (
                    <div className="space-y-4">
                        {activeGoals.map((goal, index) => (
                            <div
                                key={index}
                                className="flex items-center justify-between p-4 bg-gradient-to-r from-indigo-50 to-purple-50 dark:from-indigo-900/20 dark:to-purple-900/20 rounded-xl border border-indigo-200 dark:border-indigo-800"
                            >
                                <div className="flex items-center gap-4">
                                    <div className="p-2 bg-white dark:bg-gray-800 rounded-lg">
                                        <Circle className="h-5 w-5 text-indigo-600 dark:text-indigo-400" />
                                    </div>
                                    <div>
                                        <h4 className="font-semibold text-gray-900 dark:text-white">
                                            {goal.title}
                                        </h4>
                                        <p className="text-sm text-gray-600 dark:text-gray-300">
                                            {goal.description}
                                        </p>
                                        <div className="flex items-center gap-4 mt-2">
                                            <span className="text-xs text-gray-500 dark:text-gray-400 flex items-center gap-1">
                                                <Calendar className="h-3 w-3" />
                                                Due: {new Date(goal.target_date).toLocaleDateString()}
                                            </span>
                                            <span className="text-xs bg-indigo-100 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-300 px-2 py-1 rounded-full">
                                                {goal.category}
                                            </span>
                                        </div>
                                    </div>
                                </div>

                                <div className="text-right">
                                    <div className="text-sm font-medium text-gray-900 dark:text-white">
                                        {goal.progress}%
                                    </div>
                                    <div className="w-20 bg-gray-200 dark:bg-gray-700 rounded-full h-2 mt-1">
                                        <div
                                            className="bg-gradient-to-r from-indigo-500 to-purple-500 h-2 rounded-full transition-all duration-500"
                                            style={{ width: `${goal.progress}%` }}
                                        ></div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                ) : (
                    <div className="text-center py-8">
                        <Target className="h-12 w-12 text-gray-300 dark:text-gray-600 mx-auto mb-3" />
                        <p className="text-gray-500 dark:text-gray-400 mb-4">No active goals. Set your learning objectives!</p>
                        <button className="inline-flex items-center gap-2 bg-gradient-to-r from-indigo-600 to-purple-600 text-white px-4 py-2 rounded-xl font-medium hover:shadow-lg transition-all duration-300">
                            <Plus className="h-4 w-4" />
                            Set New Goal
                        </button>
                    </div>
                )}
            </div>

            {/* Goal Categories */}
            <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg border border-gray-100 dark:border-gray-700">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Goal Categories</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {goalCategories.map((category, index) => (
                        <div
                            key={index}
                            className="group p-4 bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-700/50 dark:to-gray-800/50 rounded-xl border border-gray-200 dark:border-gray-700 hover:shadow-md transition-all duration-300 cursor-pointer"
                        >
                            <div className="flex items-center justify-between mb-2">
                                <h4 className="font-medium text-gray-900 dark:text-white">{category.name}</h4>
                                <div className={`w-3 h-3 bg-gradient-to-r ${category.color} rounded-full`}></div>
                            </div>
                            <p className="text-sm text-gray-600 dark:text-gray-300">
                                Set goals for {category.name.toLowerCase()} improvement
                            </p>
                        </div>
                    ))}
                </div>
            </div>

            {/* Quick Goal Setting */}
            <div className="bg-gradient-to-r from-indigo-50 to-purple-50 dark:from-indigo-900/20 dark:to-purple-900/20 rounded-2xl p-6 border border-indigo-100 dark:border-indigo-800">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Quick Goal Setting</h3>
                <div className="flex gap-3">
                    <input
                        type="text"
                        placeholder="Enter your learning goal..."
                        value={newGoal}
                        onChange={(e) => setNewGoal(e.target.value)}
                        className="flex-1 px-4 py-3 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                    />
                    <button className="px-6 py-3 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-xl font-medium hover:shadow-lg transition-all duration-300 flex items-center gap-2">
                        <Plus className="h-4 w-4" />
                        Add Goal
                    </button>
                </div>
            </div>
        </div>
    );
}
