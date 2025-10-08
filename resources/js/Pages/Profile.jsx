import React, { useState } from 'react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, usePage } from '@inertiajs/react';
import ProfileHeader from './Profile/Partials/ProfileHeader';
import ProgressOverview from './Profile/Partials/ProgressOverview';
import AchievementGallery from './Profile/Partials/AchievementGallery';
import ActivityFeed from './Profile/Partials/ActivityFeed';
import LearningGoals from './Profile/Partials/LearningGoals';
import UpdateProfileInformationForm from './Profile/Partials/UpdateProfileInformationForm';
import UpdatePasswordForm from './Profile/Partials/UpdatePasswordForm';
import DeleteUserForm from './Profile/Partials/DeleteUserForm';
import { User, BookOpen, Award, Activity, Target, Settings, Shield } from "lucide-react";

export default function Profile({ auth }) {
    const { flash } = usePage().props;
    const [activeTab, setActiveTab] = useState('overview');

    // Mock data - in real app, this would come from props or API
    const userStats = {
        coursesEnrolled: 12,
        certificatesEarned: 5,
        hoursLearned: 156,
        streakDays: 23
    };

    const progressData = {
        currentCourses: 3,
        hoursThisWeek: 8,
        goalsCompleted: 7,
        certificates: 5
    };

    const achievements = [
        { title: "First Steps", description: "Completed your first lesson", type: "beginner", level: 1 },
        { title: "Week Warrior", description: "7-day learning streak", type: "streak", level: 2 },
        { title: "Grammar Master", description: "Completed grammar module", type: "intermediate", level: 3 },
        { title: "Perfect Score", description: "100% on practice test", type: "perfect", level: 4 },
        { title: "Conversation Ready", description: "Completed conversation course", type: "advanced", level: 5 },
        { title: "Kanji Beginner", description: "Learned 50 kanji characters", type: "kanji", level: 2 }
    ];

    const certificates = [
        { title: "Business Japanese - Beginner", earned_date: "2024-01-15", type: "course" },
        { title: "JLPT N5 Grammar Certificate", earned_date: "2024-02-20", type: "jlpt" },
        { title: "Japanese Pronunciation Mastery", earned_date: "2024-03-10", type: "course" }
    ];

    const activities = [
        { title: "Course Completed", description: "Finished 'Business Japanese Intensive'", type: "course_completed", created_at: new Date(Date.now() - 2 * 60 * 60 * 1000) },
        { title: "Lesson Started", description: "Began 'JLPT N4 Vocabulary' lesson", type: "course_started", created_at: new Date(Date.now() - 5 * 60 * 60 * 1000) },
        { title: "Certificate Earned", description: "Earned 'Japanese Pronunciation' certificate", type: "certificate_earned", created_at: new Date(Date.now() - 24 * 60 * 60 * 1000) },
        { title: "Streak Achieved", description: "10-day learning streak!", type: "streak_achieved", created_at: new Date(Date.now() - 48 * 60 * 60 * 1000) }
    ];

    const notifications = [
        { title: "New Course Available", message: "Advanced Japanese Conversation is now live!", read: false, created_at: new Date(Date.now() - 30 * 60 * 1000) },
        { title: "Live Class Reminder", message: "Your Japanese Grammar class starts in 1 hour", read: false, created_at: new Date(Date.now() - 2 * 60 * 60 * 1000) },
        { title: "Achievement Unlocked", message: "You've earned the 'Week Warrior' badge!", read: true, created_at: new Date(Date.now() - 24 * 60 * 60 * 1000) }
    ];

    const goals = [
        { title: "Pass JLPT N4", description: "Complete all N4 practice tests with 80%+ score", category: "JLPT Certification", progress: 65, target_date: "2024-06-01", completed: false },
        { title: "Learn 200 Kanji", description: "Master 200 new kanji characters", category: "Kanji", progress: 40, target_date: "2024-05-15", completed: false },
        { title: "Daily Conversation Practice", description: "Practice speaking Japanese for 30 minutes daily", category: "Conversation", progress: 85, target_date: "2024-04-30", completed: false },
        { title: "Complete Business Course", description: "Finish the Business Japanese Intensive course", category: "Business", progress: 100, target_date: "2024-03-15", completed: true }
    ];

    const tabs = [
        { id: 'overview', label: 'Overview', icon: <User className="h-4 w-4" /> },
        { id: 'learning', label: 'Learning', icon: <BookOpen className="h-4 w-4" /> },
        { id: 'achievements', label: 'Achievements', icon: <Award className="h-4 w-4" /> },
        { id: 'activity', label: 'Activity', icon: <Activity className="h-4 w-4" /> },
        { id: 'goals', label: 'Goals', icon: <Target className="h-4 w-4" /> },
        { id: 'settings', label: 'Settings', icon: <Settings className="h-4 w-4" /> },
        { id: 'security', label: 'Security', icon: <Shield className="h-4 w-4" /> }
    ];

    const renderTabContent = () => {
        switch (activeTab) {
            case 'overview':
                return (
                    <div className="space-y-8">
                        <ProgressOverview progress={progressData} />
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                            <AchievementGallery achievements={achievements} certificates={certificates} />
                            <ActivityFeed activities={activities} notifications={notifications} />
                        </div>
                    </div>
                );
            case 'learning':
                return (
                    <div className="space-y-8">
                        <ProgressOverview progress={progressData} />
                        <LearningGoals goals={goals} />
                    </div>
                );
            case 'achievements':
                return <AchievementGallery achievements={achievements} certificates={certificates} />;
            case 'activity':
                return <ActivityFeed activities={activities} notifications={notifications} />;
            case 'goals':
                return <LearningGoals goals={goals} />;
            case 'settings':
                return (
                    <div className="max-w-4xl">
                        <UpdateProfileInformationForm
                            mustVerifyEmail={false}
                            status={flash?.status}
                            className="mb-8"
                        />
                    </div>
                );
            case 'security':
                return (
                    <div className="max-w-4xl space-y-8">
                        <UpdatePasswordForm />
                        <DeleteUserForm />
                    </div>
                );
            default:
                return <div>Content for {activeTab}</div>;
        }
    };

    return (
        <AuthenticatedLayout
            user={auth.user}
            header={<h2 className="font-semibold text-xl text-gray-800 dark:text-gray-200 leading-tight">Profile</h2>}
        >
            <Head title="Profile" />

            <div className="py-8">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    {/* Profile Header */}
                    <div className="mb-8">
                        <ProfileHeader user={auth.user} stats={userStats} />
                    </div>

                    {/* Navigation Tabs */}
                    <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg border border-gray-100 dark:border-gray-700 mb-8">
                        <div className="border-b border-gray-200 dark:border-gray-700">
                            <nav className="flex space-x-8 px-6" aria-label="Tabs">
                                {tabs.map((tab) => (
                                    <button
                                        key={tab.id}
                                        onClick={() => setActiveTab(tab.id)}
                                        className={`py-4 px-1 border-b-2 font-medium text-sm transition-all duration-300 flex items-center gap-2 ${
                                            activeTab === tab.id
                                                ? 'border-indigo-500 text-indigo-600 dark:text-indigo-400'
                                                : 'border-transparent text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300 hover:border-gray-300 dark:hover:border-gray-600'
                                        }`}
                                    >
                                        {tab.icon}
                                        {tab.label}
                                    </button>
                                ))}
                            </nav>
                        </div>

                        {/* Tab Content */}
                        <div className="p-6">
                            {renderTabContent()}
                        </div>
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
