import { useState } from 'react';
import { Inertia } from '@inertiajs/inertia';
import { ShoppingCart, CreditCard, Minus, Plus, Clock, Users, Star, BookOpen, Heart, Eye, Sparkles, ArrowUpDown, Grid3X3, List } from 'lucide-react';
import { CourseCardSkeleton } from './LoadingStates';
import { EmptyCoursesGrid } from './EmptyStates';

export default function CoursesGrid({ courses, isLoading = false, searchTerm = '', selectedCategory = 'all', selectedLevel = 'all', onClearFilters }) {
    const [quantities, setQuantities] = useState({});
    const [wishlistedCourses, setWishlistedCourses] = useState(new Set());
    const [hoveredCourse, setHoveredCourse] = useState(null);
    const [sortBy, setSortBy] = useState('title');
    const [sortOrder, setSortOrder] = useState('asc');
    const [viewMode, setViewMode] = useState('grid'); // 'grid' or 'list'

    const handleQuantityChange = (courseId, value) => {
        setQuantities(prev => ({ ...prev, [courseId]: Math.max(1, value) }));
    };

    const addToCart = (courseId) => {
        const quantity = quantities[courseId] || 1;
        Inertia.post(`/cart/add/${courseId}`, { quantity });
    };

    const toggleWishlist = (courseId, e) => {
        e.preventDefault();
        e.stopPropagation();
        setWishlistedCourses(prev => {
            const newSet = new Set(prev);
            if (newSet.has(courseId)) {
                newSet.delete(courseId);
            } else {
                newSet.add(courseId);
            }
            return newSet;
        });
    };

    const handleCourseClick = (course) => {
        if (course.slug) {
            window.location.href = `/courses/${course.slug}`;
        }
    };

    const handleSort = (field) => {
        if (sortBy === field) {
            setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
        } else {
            setSortBy(field);
            setSortOrder('asc');
        }
    };

    const sortedCourses = [...courses].sort((a, b) => {
        let aValue = a[sortBy] || '';
        let bValue = b[sortBy] || '';

        // Handle numeric sorting for price and rating
        if (sortBy === 'price' || sortBy === 'rating') {
            aValue = parseFloat(aValue) || 0;
            bValue = parseFloat(bValue) || 0;
        } else {
            // Handle string sorting
            aValue = String(aValue).toLowerCase();
            bValue = String(bValue).toLowerCase();
        }

        if (sortOrder === 'asc') {
            return aValue > bValue ? 1 : -1;
        } else {
            return aValue < bValue ? 1 : -1;
        }
    });

    const sortOptions = [
        { key: 'title', label: 'Title' },
        { key: 'price', label: 'Price' },
        { key: 'rating', label: 'Rating' },
        { key: 'level', label: 'Level' },
        { key: 'category', label: 'Category' },
    ];

    if (isLoading) {
        return (
            <div className="space-y-8">
                {/* Sort and View Controls Skeleton */}
                <div className="flex flex-col sm:flex-row justify-between items-center gap-4 p-4 bg-white dark:bg-gray-800 rounded-2xl shadow-lg border border-gray-100 dark:border-gray-700">
                    <div className="flex gap-4">
                        <div className="h-10 bg-gray-200 dark:bg-gray-700 rounded-xl w-32 animate-pulse"></div>
                        <div className="h-10 bg-gray-200 dark:bg-gray-700 rounded-xl w-32 animate-pulse"></div>
                    </div>
                    <div className="flex gap-2">
                        <div className="h-10 bg-gray-200 dark:bg-gray-700 rounded-xl w-20 animate-pulse"></div>
                        <div className="h-10 bg-gray-200 dark:bg-gray-700 rounded-xl w-20 animate-pulse"></div>
                    </div>
                </div>
                <CourseCardSkeleton count={8} />
            </div>
        );
    }

    if (sortedCourses.length === 0) {
        return <EmptyCoursesGrid
            searchTerm={searchTerm}
            selectedCategory={selectedCategory}
            selectedLevel={selectedLevel}
            onClearFilters={onClearFilters}
        />;
    }

    return (
        <div className="space-y-8">
            {/* Premium Sort and View Controls */}
            <div className="flex flex-col sm:flex-row justify-between items-center gap-4 p-4 bg-white dark:bg-gray-800 rounded-2xl shadow-lg border border-gray-100 dark:border-gray-700">
                <div className="flex flex-wrap gap-4 items-center">
                    <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Sort by:</span>
                    <div className="flex gap-2">
                        {sortOptions.map(option => (
                            <button
                                key={option.key}
                                onClick={() => handleSort(option.key)}
                                className={`flex items-center gap-2 px-3 py-2 rounded-xl text-sm font-medium transition-all duration-300 ${
                                    sortBy === option.key
                                        ? 'bg-gradient-to-r from-indigo-500 to-purple-600 text-white shadow-lg'
                                        : 'bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
                                }`}
                            >
                                {option.label}
                                {sortBy === option.key && (
                                    <ArrowUpDown className={`h-4 w-4 transition-transform duration-300 ${sortOrder === 'desc' ? 'rotate-180' : ''}`} />
                                )}
                            </button>
                        ))}
                    </div>
                </div>

                <div className="flex gap-2">
                    <button
                        onClick={() => setViewMode('grid')}
                        className={`p-2 rounded-xl transition-all duration-300 ${
                            viewMode === 'grid'
                                ? 'bg-gradient-to-r from-indigo-500 to-purple-600 text-white shadow-lg'
                                : 'bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
                        }`}
                        title="Grid View"
                    >
                        <Grid3X3 className="h-5 w-5" />
                    </button>
                    <button
                        onClick={() => setViewMode('list')}
                        className={`p-2 rounded-xl transition-all duration-300 ${
                            viewMode === 'list'
                                ? 'bg-gradient-to-r from-indigo-500 to-purple-600 text-white shadow-lg'
                                : 'bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
                        }`}
                        title="List View"
                    >
                        <List className="h-5 w-5" />
                    </button>
                </div>
            </div>

            {/* Courses Grid/List */}
            <div className={
                viewMode === 'grid'
                    ? "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3 gap-6 lg:gap-6"
                    : "space-y-6"
            }>
                {sortedCourses.map(course => (
                    <div
                        key={course.id}
                        className="bg-white dark:bg-gray-800 rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-500 group relative flex flex-col overflow-hidden border border-gray-100 dark:border-gray-700 hover:border-indigo-200 dark:hover:border-indigo-600 cursor-pointer transform hover:-translate-y-2"
                        onClick={() => handleCourseClick(course)}
                        onMouseEnter={() => setHoveredCourse(course.id)}
                        onMouseLeave={() => setHoveredCourse(null)}
                    >
                        {/* Enhanced Image Section */}
                        <div className="relative overflow-hidden">
                            <img
                                src={course.image || 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRbDIgk1luhgp8ou1SfoFuZJuNjTiTGDINQ9Q&s'}
                                alt={course.title}
                                className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-700"
                                loading="lazy"
                                onError={(e) => {
                                    e.target.src = 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRbDIgk1luhgp8ou1SfoFuZJuNjTiTGDINQ9Q&s';
                                }}
                            />

                            {/* Enhanced Gradient Overlay */}
                            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

                            {/* Wishlist Button */}
                            <button
                                onClick={(e) => toggleWishlist(course.id, e)}
                                className={`absolute top-4 left-4 w-10 h-10 rounded-full backdrop-blur-sm border transition-all duration-300 transform ${
                                    wishlistedCourses.has(course.id)
                                        ? 'bg-red-500 text-white border-red-500 scale-110'
                                        : 'bg-white/20 text-white border-white/30 hover:bg-white/30 hover:scale-110'
                                }`}
                            >
                                <Heart className={`h-5 w-5 mx-auto transition-all duration-300 ${wishlistedCourses.has(course.id) ? 'fill-current' : ''}`} />
                            </button>

                            {/* Quick View Button */}
                            <button
                                onClick={(e) => {
                                    e.stopPropagation();
                                    handleCourseClick(course);
                                }}
                                className="absolute top-4 right-4 w-10 h-10 bg-white/20 backdrop-blur-sm text-white rounded-full border border-white/30 hover:bg-white/30 transition-all duration-300 transform opacity-0 group-hover:opacity-100 hover:scale-110"
                            >
                                <Eye className="h-5 w-5 mx-auto" />
                            </button>

                            {/* Price Badge - Enhanced */}
                            <div className="absolute bottom-4 right-4 bg-gradient-to-r from-indigo-500 to-purple-600 text-white font-bold px-4 py-2 rounded-2xl shadow-lg text-sm transform group-hover:scale-105 transition-transform duration-300">
                                ${course.price}
                            </div>

                            {/* Level Badge */}
                            <div className="absolute bottom-4 left-4 bg-white/95 dark:bg-gray-800/95 backdrop-blur-sm text-gray-900 dark:text-white font-semibold px-3 py-1 rounded-full shadow-lg text-xs border border-white/20">
                                {course.level || 'Beginner'}
                            </div>

                            {/* Rating Badge */}
                            <div className="absolute top-16 left-4 bg-black/70 backdrop-blur-sm text-white px-3 py-1 rounded-full shadow-lg text-xs flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                                <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                                <span>{course.rating || '4.5'}</span>
                            </div>

                            {/* Decorative Sparkles */}
                            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                                <Sparkles className="h-8 w-8 text-yellow-300 animate-pulse" />
                            </div>
                        </div>

                        {/* Enhanced Content Section */}
                        <div className="p-6 flex flex-col h-full">
                            <h3 className="text-xl font-bold text-gray-900 dark:text-white group-hover:text-indigo-600 transition-colors duration-300 mb-3 line-clamp-2 leading-tight">
                                {course.title}
                            </h3>

                            <p className="text-gray-600 dark:text-gray-300 text-sm line-clamp-3 mb-4 flex-grow leading-relaxed">
                                {course.description}
                            </p>

                            {/* Enhanced Course Stats */}
                            <div className="flex items-center justify-between text-xs text-gray-500 dark:text-gray-400 mb-6 space-x-4">
                                <div className="flex items-center gap-1 bg-gray-50 dark:bg-gray-700 px-2 py-1 rounded-lg">
                                    <Clock size={14} className="text-indigo-500" />
                                    <span>{course.duration || '8 weeks'}</span>
                                </div>
                                <div className="flex items-center gap-1 bg-gray-50 dark:bg-gray-700 px-2 py-1 rounded-lg">
                                    <BookOpen size={14} className="text-purple-500" />
                                    <span>{course.lessons || '12'} lessons</span>
                                </div>
                                <div className="flex items-center gap-1 bg-gray-50 dark:bg-gray-700 px-2 py-1 rounded-lg">
                                    <Users size={14} className="text-green-500" />
                                    <span>{course.students || '150'}</span>
                                </div>
                            </div>

                            {/* Quantity Selector - Enhanced */}
                            <div className="mb-4">
                                <div className="flex items-center justify-between mb-2">
                                    <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Quantity:</span>
                                    <span className="text-sm text-gray-500 dark:text-gray-400">
                                        ${(course.price * (quantities[course.id] || 1)).toFixed(2)}
                                    </span>
                                </div>
                                <div className="flex items-center border border-gray-200 dark:border-gray-600 rounded-2xl overflow-hidden bg-gray-50 dark:bg-gray-700">
                                    <button
                                        onClick={() => handleQuantityChange(course.id, (quantities[course.id] || 1) - 1)}
                                        className="px-3 py-2 bg-gray-100 dark:bg-gray-600 hover:bg-gray-200 dark:hover:bg-gray-500 transition-colors duration-200"
                                        disabled={quantities[course.id] <= 1}
                                    >
                                        <Minus size={14} className="text-gray-600 dark:text-gray-300" />
                                    </button>
                                    <input
                                        type="number"
                                        min="1"
                                        value={quantities[course.id] || 1}
                                        onChange={(e) => handleQuantityChange(course.id, parseInt(e.target.value) || 1)}
                                        className="w-16 px-2 py-2 text-center border-0 focus:ring-0 bg-transparent text-gray-800 dark:text-white font-medium"
                                    />
                                    <button
                                        onClick={() => handleQuantityChange(course.id, (quantities[course.id] || 1) + 1)}
                                        className="px-3 py-2 bg-gray-100 dark:bg-gray-600 hover:bg-gray-200 dark:hover:bg-gray-500 transition-colors duration-200"
                                    >
                                        <Plus size={14} className="text-gray-600 dark:text-gray-300" />
                                    </button>
                                </div>
                            </div>

                            {/* Enhanced Action Buttons */}
                            <div className="mt-auto space-y-3">
                                <button
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        addToCart(course.id);
                                    }}
                                    className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-gradient-to-r from-red-500 to-pink-600 hover:from-red-600 hover:to-pink-700 text-white rounded-2xl font-semibold shadow-lg hover:scale-105 hover:shadow-xl transition-all duration-300 transform group relative overflow-hidden"
                                >
                                    <div className="absolute inset-0 bg-gradient-to-r from-white/0 to-white/20 transform -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-700"></div>
                                    <ShoppingCart size={16} className="relative z-10" />
                                    <span className="relative z-10">Add to Cart</span>
                                </button>
                                <a
                                    href={`/courses/${course.slug}`}
                                    className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 text-white rounded-2xl font-semibold shadow-lg hover:scale-105 hover:shadow-xl transition-all duration-300 transform group relative overflow-hidden"
                                    onClick={(e) => e.stopPropagation()}
                                >
                                    <div className="absolute inset-0 bg-gradient-to-r from-white/0 to-white/20 transform -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-700"></div>
                                    <CreditCard size={16} className="relative z-10" />
                                    <span className="relative z-10">View Details</span>
                                </a>
                            </div>
                        </div>

                        {/* Enhanced Ribbons */}
                        {course.is_new && (
                            <div className="absolute top-0 left-0 bg-gradient-to-r from-yellow-400 to-orange-500 text-white font-bold text-xs px-4 py-2 rounded-br-2xl shadow-lg transform -rotate-12 origin-top-left">
                                NEW
                            </div>
                        )}
                        {course.is_popular && (
                            <div className="absolute top-0 right-0 bg-gradient-to-r from-green-400 to-teal-500 text-white font-bold text-xs px-4 py-2 rounded-bl-2xl shadow-lg transform rotate-12 origin-top-right">
                                POPULAR
                            </div>
                        )}

                        {/* Decorative Elements */}
                        <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-indigo-100/30 to-purple-100/30 dark:from-indigo-900/20 dark:to-purple-900/20 rounded-full -z-10 group-hover:scale-110 transition-transform duration-500"></div>
                    </div>
                ))}
            </div>
        </div>
    );
}
