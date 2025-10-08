import { BookOpen, Clock, Users, Star, Sparkles } from 'lucide-react';

export const CourseCardSkeleton = () => {
    return (
        <div className="bg-white dark:bg-gray-800 rounded-3xl shadow-lg overflow-hidden border border-gray-100 dark:border-gray-700 animate-pulse">
            {/* Image Skeleton */}
            <div className="relative overflow-hidden">
                <div className="w-full h-48 bg-gradient-to-br from-gray-200 via-gray-300 to-gray-200 dark:from-gray-700 dark:via-gray-600 dark:to-gray-700"></div>

                {/* Skeleton Badges */}
                <div className="absolute top-4 left-4 w-10 h-10 bg-gray-300 dark:bg-gray-600 rounded-full"></div>
                <div className="absolute top-4 right-4 w-10 h-10 bg-gray-300 dark:bg-gray-600 rounded-full"></div>
                <div className="absolute bottom-4 right-4 w-16 h-8 bg-gradient-to-r from-indigo-300 to-purple-300 dark:from-indigo-600 dark:to-purple-600 rounded-2xl"></div>
                <div className="absolute bottom-4 left-4 w-20 h-6 bg-gray-300 dark:bg-gray-600 rounded-full"></div>
                <div className="absolute top-16 left-4 w-16 h-6 bg-gray-400 dark:bg-gray-500 rounded-full"></div>
            </div>

            {/* Content Skeleton */}
            <div className="p-6 flex flex-col h-full">
                {/* Title */}
                <div className="h-6 bg-gray-200 dark:bg-gray-700 rounded-lg mb-3 w-3/4"></div>

                {/* Description */}
                <div className="space-y-2 mb-4 flex-grow">
                    <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-full"></div>
                    <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-5/6"></div>
                    <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-4/6"></div>
                </div>

                {/* Stats */}
                <div className="flex justify-between mb-6 space-x-4">
                    <div className="h-6 bg-gray-200 dark:bg-gray-700 rounded-lg w-16"></div>
                    <div className="h-6 bg-gray-200 dark:bg-gray-700 rounded-lg w-16"></div>
                    <div className="h-6 bg-gray-200 dark:bg-gray-700 rounded-lg w-16"></div>
                </div>

                {/* Quantity Selector */}
                <div className="mb-4">
                    <div className="flex justify-between mb-2">
                        <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-16"></div>
                        <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-12"></div>
                    </div>
                    <div className="h-10 bg-gray-200 dark:bg-gray-700 rounded-2xl"></div>
                </div>

                {/* Buttons */}
                <div className="mt-auto space-y-3">
                    <div className="h-12 bg-gradient-to-r from-red-300 to-pink-300 dark:from-red-600 dark:to-pink-600 rounded-2xl"></div>
                    <div className="h-12 bg-gradient-to-r from-indigo-300 to-purple-300 dark:from-indigo-600 dark:to-purple-600 rounded-2xl"></div>
                </div>
            </div>

            {/* Decorative Elements */}
            <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-indigo-100/30 to-purple-100/30 dark:from-indigo-900/20 dark:to-purple-900/20 rounded-full -z-10"></div>
        </div>
    );
};

export const CourseGridSkeleton = ({ count = 8 }) => {
    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 lg:gap-8">
            {Array.from({ length: count }).map((_, index) => (
                <CourseCardSkeleton key={index} />
            ))}
        </div>
    );
};

export const HeroSkeleton = () => {
    return (
        <div className="relative bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-600 text-white overflow-hidden">
            <div className="absolute inset-0">
                <div className="absolute top-20 left-10 w-72 h-72 bg-white/10 rounded-full blur-3xl animate-pulse"></div>
                <div className="absolute bottom-20 right-10 w-96 h-96 bg-white/5 rounded-full blur-3xl animate-pulse delay-1000"></div>
            </div>

            <div className="absolute inset-0 bg-black/20"></div>
            <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
                <div className="text-center animate-pulse">
                    <div className="h-8 bg-white/20 rounded-full w-64 mx-auto mb-8"></div>
                    <div className="h-16 bg-white/20 rounded-2xl w-96 mx-auto mb-8"></div>
                    <div className="h-6 bg-white/20 rounded-lg w-[600px] mx-auto mb-12"></div>

                    <div className="flex justify-center gap-8">
                        <div className="h-16 bg-white/20 rounded-2xl w-24"></div>
                        <div className="h-16 bg-white/20 rounded-2xl w-24"></div>
                        <div className="h-16 bg-white/20 rounded-2xl w-24"></div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export const FilterSkeleton = () => {
    return (
        <div className="bg-white dark:bg-gray-800 rounded-3xl shadow-2xl p-8 mb-12 border border-gray-100 dark:border-gray-700 animate-pulse">
            <div className="h-12 bg-gray-200 dark:bg-gray-700 rounded-2xl mb-8"></div>

            <div className="flex flex-col md:flex-row gap-6 items-center justify-between">
                <div className="flex flex-wrap gap-4">
                    <div className="h-10 bg-gray-200 dark:bg-gray-700 rounded-xl w-32"></div>
                    <div className="h-10 bg-gray-200 dark:bg-gray-700 rounded-xl w-32"></div>
                </div>
                <div className="h-6 bg-gray-200 dark:bg-gray-700 rounded w-48"></div>
            </div>
        </div>
    );
};

export const EmptyStateSkeleton = () => {
    return (
        <div className="text-center py-16 animate-pulse">
            <div className="h-16 w-16 bg-gray-300 dark:bg-gray-600 rounded-full mx-auto mb-4"></div>
            <div className="h-8 bg-gray-300 dark:bg-gray-600 rounded-lg w-64 mx-auto mb-2"></div>
            <div className="h-6 bg-gray-300 dark:bg-gray-600 rounded w-96 mx-auto mb-6"></div>
            <div className="h-12 bg-gradient-to-r from-indigo-300 to-purple-300 dark:from-indigo-600 dark:to-purple-600 rounded-xl w-40 mx-auto"></div>
        </div>
    );
};
