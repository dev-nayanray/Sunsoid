import { Head } from '@inertiajs/react';
import { useState, useEffect } from 'react';
import AppLayout from '@/Layouts/AppLayout';
import CoursesGrid from '@/Components/CoursesGrid';
import { Search, Filter, BookOpen, Users, Clock, Star, Sparkles, GraduationCap, TrendingUp, Award, Globe } from 'lucide-react';

export default function CoursesIndex({ courses }) {
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedCategory, setSelectedCategory] = useState('all');
    const [selectedLevel, setSelectedLevel] = useState('all');
    const [isVisible, setIsVisible] = useState(false);
    const [isLoading, setIsLoading] = useState(false);

    useEffect(() => {
        setIsVisible(true);
    }, []);

    // Filter courses based on search and filters
    const filteredCourses = courses.filter(course => {
        const matchesSearch = course.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                             course.description.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesCategory = selectedCategory === 'all' || course.category === selectedCategory;
        const matchesLevel = selectedLevel === 'all' || course.level === selectedLevel;

        return matchesSearch && matchesCategory && matchesLevel;
    });

    const categories = ['all', ...new Set(courses.map(course => course.category).filter(Boolean))];
    const levels = ['all', 'Beginner', 'Intermediate', 'Advanced'];

    const handleClearFilters = () => {
        setSearchTerm('');
        setSelectedCategory('all');
        setSelectedLevel('all');
    };

    // Calculate statistics
    const totalCourses = courses.length;
    const totalCategories = new Set(courses.map(course => course.category).filter(Boolean)).size;
    const averageRating = Math.round((courses.reduce((acc, course) => acc + (course.rating || 0), 0) / courses.length) * 10) / 10;
    const totalStudents = courses.reduce((acc, course) => acc + (course.students || 0), 0);

    return (
        <AppLayout>
            <Head title="Courses" />

            {/* Enhanced Hero Section */}
            <div className="relative bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-600 text-white overflow-hidden">
                {/* Animated Background Elements */}
                <div className="absolute inset-0">
                    <div className="absolute top-20 left-10 w-72 h-72 bg-white/10 rounded-full blur-3xl animate-pulse"></div>
                    <div className="absolute bottom-20 right-10 w-96 h-96 bg-white/5 rounded-full blur-3xl animate-pulse delay-1000"></div>
                    <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gradient-to-r from-white/5 to-transparent rounded-full blur-3xl"></div>
                </div>

                {/* Floating Icons */}
                <div className="absolute inset-0 overflow-hidden">
                    <BookOpen className="absolute top-20 left-20 h-8 w-8 text-white/20 animate-bounce" style={{ animationDelay: '0s' }} />
                    <GraduationCap className="absolute top-40 right-32 h-6 w-6 text-white/30 animate-bounce" style={{ animationDelay: '1s' }} />
                    <Users className="absolute bottom-32 left-32 h-10 w-10 text-white/20 animate-bounce" style={{ animationDelay: '2s' }} />
                    <Sparkles className="absolute bottom-20 right-20 h-8 w-8 text-white/25 animate-bounce" style={{ animationDelay: '1.5s' }} />
                </div>

                <div className="absolute inset-0 bg-black/20"></div>
                <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
                    <div className={`text-center transform transition-all duration-1000 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
                        <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm rounded-full px-6 py-3 mb-8 border border-white/20">
                            <Sparkles className="h-5 w-5 text-yellow-300" />
                            <span className="text-indigo-100 font-medium">Discover Your Learning Path</span>
                        </div>

                        <h1 className="text-5xl md:text-7xl font-bold mb-8 bg-gradient-to-r from-white via-indigo-100 to-purple-200 bg-clip-text text-transparent leading-tight">
                            All Courses
                        </h1>

                        <p className="text-xl md:text-2xl text-indigo-100 max-w-4xl mx-auto leading-relaxed mb-12">
                            Explore our comprehensive collection of language courses designed to help you achieve fluency.
                            <span className="block mt-2 font-medium text-white">Choose from beginner to advanced levels and start your journey today.</span>
                        </p>

                        {/* Enhanced Quick Stats */}
                        <div className="flex flex-wrap justify-center gap-8 text-center">
                            <div className="bg-white/10 backdrop-blur-sm rounded-2xl px-6 py-4 border border-white/20 hover:bg-white/15 transition-all duration-300 transform hover:scale-105">
                                <div className="flex items-center justify-center mb-2">
                                    <BookOpen className="h-6 w-6 text-indigo-200 mr-2" />
                                    <div className="text-2xl font-bold text-white">{totalCourses}+</div>
                                </div>
                                <div className="text-indigo-200">Courses Available</div>
                            </div>
                            <div className="bg-white/10 backdrop-blur-sm rounded-2xl px-6 py-4 border border-white/20 hover:bg-white/15 transition-all duration-300 transform hover:scale-105">
                                <div className="flex items-center justify-center mb-2">
                                    <Globe className="h-6 w-6 text-purple-200 mr-2" />
                                    <div className="text-2xl font-bold text-white">{totalCategories}</div>
                                </div>
                                <div className="text-indigo-200">Categories</div>
                            </div>
                            <div className="bg-white/10 backdrop-blur-sm rounded-2xl px-6 py-4 border border-white/20 hover:bg-white/15 transition-all duration-300 transform hover:scale-105">
                                <div className="flex items-center justify-center mb-2">
                                    <Star className="h-6 w-6 text-yellow-300 mr-2" />
                                    <div className="text-2xl font-bold text-white">{averageRating}</div>
                                </div>
                                <div className="text-indigo-200">Avg Rating</div>
                            </div>
                            <div className="bg-white/10 backdrop-blur-sm rounded-2xl px-6 py-4 border border-white/20 hover:bg-white/15 transition-all duration-300 transform hover:scale-105">
                                <div className="flex items-center justify-center mb-2">
                                    <Users className="h-6 w-6 text-green-200 mr-2" />
                                    <div className="text-2xl font-bold text-white">{totalStudents.toLocaleString()}</div>
                                </div>
                                <div className="text-indigo-200">Students Enrolled</div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Enhanced Search and Filters Section */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-16 relative z-10">
                <div className="bg-white dark:bg-gray-800 rounded-3xl shadow-2xl p-8 mb-12 border border-gray-100 dark:border-gray-700">
                    {/* Search Bar */}
                    <div className="relative mb-8">
                        <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
                        <input
                            type="text"
                            placeholder="Search courses..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="w-full pl-12 pr-4 py-4 border-2 border-gray-200 dark:border-gray-600 rounded-2xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 dark:bg-gray-700 dark:text-white transition-all duration-300 bg-white"
                        />
                    </div>

                    {/* Filters */}
                    <div className="flex flex-col md:flex-row gap-6 items-center justify-between">
                        <div className="flex flex-wrap gap-4">
                            {/* Category Filter */}
                            <div className="flex items-center gap-2">
                                <Filter className="h-5 w-5 text-gray-500" />
                                <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Category:</span>
                                <select
                                    value={selectedCategory}
                                    onChange={(e) => setSelectedCategory(e.target.value)}
                                    className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 dark:bg-gray-700 dark:text-white bg-white"
                                >
                                    {categories.map(category => (
                                        <option key={category} value={category}>
                                            {category === 'all' ? 'All Categories' : category}
                                        </option>
                                    ))}
                                </select>
                            </div>

                            {/* Level Filter */}
                            <div className="flex items-center gap-2">
                                <GraduationCap className="h-5 w-5 text-gray-500" />
                                <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Level:</span>
                                <select
                                    value={selectedLevel}
                                    onChange={(e) => setSelectedLevel(e.target.value)}
                                    className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 dark:bg-gray-700 dark:text-white bg-white"
                                >
                                    {levels.map(level => (
                                        <option key={level} value={level}>
                                            {level === 'all' ? 'All Levels' : level}
                                        </option>
                                    ))}
                                </select>
                            </div>
                        </div>

                        {/* Results Count */}
                        <div className="text-sm text-gray-600 dark:text-gray-400">
                            Showing {filteredCourses.length} of {courses.length} courses
                        </div>
                    </div>
                </div>

                {/* Enhanced Courses Grid */}
                <CoursesGrid
                    courses={filteredCourses}
                    isLoading={isLoading}
                    searchTerm={searchTerm}
                    selectedCategory={selectedCategory}
                    selectedLevel={selectedLevel}
                    onClearFilters={handleClearFilters}
                />
            </div>
        </AppLayout>
    );
}
