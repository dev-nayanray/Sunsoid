import { BookOpen, Search, Filter, Sparkles, ArrowLeft, Home } from 'lucide-react';

export const EmptyCoursesGrid = ({ searchTerm, selectedCategory, selectedLevel, onClearFilters }) => {
    const hasActiveFilters = searchTerm || selectedCategory !== 'all' || selectedLevel !== 'all';

    return (
        <div className="text-center py-16 px-4">
            <div className="relative inline-block mb-8">
                <div className="w-24 h-24 bg-gradient-to-br from-indigo-100 to-purple-100 dark:from-indigo-900/30 dark:to-purple-900/30 rounded-full flex items-center justify-center mx-auto mb-6 relative">
                    <BookOpen className="h-12 w-12 text-indigo-500 dark:text-indigo-400" />
                    <div className="absolute -top-2 -right-2 w-8 h-8 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full flex items-center justify-center animate-bounce">
                        <Sparkles className="h-4 w-4 text-white" />
                    </div>
                </div>
            </div>

            <h3 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
                {hasActiveFilters ? 'No courses match your criteria' : 'No courses available'}
            </h3>

            <p className="text-lg text-gray-600 dark:text-gray-400 mb-8 max-w-md mx-auto leading-relaxed">
                {hasActiveFilters
                    ? "We couldn't find any courses matching your current search and filter settings. Try adjusting your criteria to see more results."
                    : "There are currently no courses available. Check back later for new additions to our catalog."
                }
            </p>

            {hasActiveFilters && (
                <div className="bg-indigo-50 dark:bg-indigo-900/20 rounded-2xl p-6 mb-8 max-w-lg mx-auto border border-indigo-100 dark:border-indigo-800">
                    <div className="flex items-center gap-3 mb-3">
                        <Filter className="h-5 w-5 text-indigo-500" />
                        <span className="font-semibold text-indigo-700 dark:text-indigo-300">Active Filters:</span>
                    </div>
                    <div className="flex flex-wrap gap-2 justify-center">
                        {searchTerm && (
                            <span className="bg-white dark:bg-gray-800 px-3 py-1 rounded-full text-sm border border-indigo-200 dark:border-indigo-700">
                                Search: "{searchTerm}"
                            </span>
                        )}
                        {selectedCategory !== 'all' && (
                            <span className="bg-white dark:bg-gray-800 px-3 py-1 rounded-full text-sm border border-indigo-200 dark:border-indigo-700">
                                Category: {selectedCategory}
                            </span>
                        )}
                        {selectedLevel !== 'all' && (
                            <span className="bg-white dark:bg-gray-800 px-3 py-1 rounded-full text-sm border border-indigo-200 dark:border-indigo-700">
                                Level: {selectedLevel}
                            </span>
                        )}
                    </div>
                </div>
            )}

            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                {hasActiveFilters && (
                    <button
                        onClick={onClearFilters}
                        className="flex items-center gap-2 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white px-8 py-3 rounded-2xl font-semibold shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
                    >
                        <ArrowLeft className="h-5 w-5" />
                        Clear All Filters
                    </button>
                )}

                <a
                    href="/"
                    className="flex items-center gap-2 bg-white dark:bg-gray-800 hover:bg-gray-50 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300 px-8 py-3 rounded-2xl font-semibold shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 border border-gray-200 dark:border-gray-600"
                >
                    <Home className="h-5 w-5" />
                    Back to Home
                </a>
            </div>

            {!hasActiveFilters && (
                <div className="mt-12 p-8 bg-gradient-to-r from-gray-50 to-indigo-50 dark:from-gray-800 dark:to-indigo-900/20 rounded-3xl border border-gray-100 dark:border-gray-700">
                    <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">What you can do:</h4>
                    <div className="grid md:grid-cols-3 gap-4 text-sm">
                        <div className="flex items-center gap-3 p-4 bg-white dark:bg-gray-700 rounded-xl">
                            <div className="w-10 h-10 bg-indigo-100 dark:bg-indigo-900/50 rounded-full flex items-center justify-center">
                                <Search className="h-5 w-5 text-indigo-500" />
                            </div>
                            <div>
                                <div className="font-medium text-gray-900 dark:text-white">Browse Categories</div>
                                <div className="text-gray-600 dark:text-gray-400">Explore different course categories</div>
                            </div>
                        </div>
                        <div className="flex items-center gap-3 p-4 bg-white dark:bg-gray-700 rounded-xl">
                            <div className="w-10 h-10 bg-purple-100 dark:bg-purple-900/50 rounded-full flex items-center justify-center">
                                <BookOpen className="h-5 w-5 text-purple-500" />
                            </div>
                            <div>
                                <div className="font-medium text-gray-900 dark:text-white">Check Back Later</div>
                                <div className="text-gray-600 dark:text-gray-400">New courses are added regularly</div>
                            </div>
                        </div>
                        <div className="flex items-center gap-3 p-4 bg-white dark:bg-gray-700 rounded-xl">
                            <div className="w-10 h-10 bg-green-100 dark:bg-green-900/50 rounded-full flex items-center justify-center">
                                <Sparkles className="h-5 w-5 text-green-500" />
                            </div>
                            <div>
                                <div className="font-medium text-gray-900 dark:text-white">Stay Updated</div>
                                <div className="text-gray-600 dark:text-gray-400">Subscribe to our newsletter</div>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export const EmptyCart = () => {
    return (
        <div className="text-center py-16 px-4">
            <div className="relative inline-block mb-8">
                <div className="w-24 h-24 bg-gradient-to-br from-red-100 to-pink-100 dark:from-red-900/30 dark:to-pink-900/30 rounded-full flex items-center justify-center mx-auto mb-6 relative">
                    <BookOpen className="h-12 w-12 text-red-500 dark:text-red-400" />
                    <div className="absolute -top-2 -right-2 w-8 h-8 bg-gradient-to-r from-gray-400 to-gray-500 rounded-full flex items-center justify-center">
                        <span className="text-white text-xs font-bold">0</span>
                    </div>
                </div>
            </div>

            <h3 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
                Your cart is empty
            </h3>

            <p className="text-lg text-gray-600 dark:text-gray-400 mb-8 max-w-md mx-auto leading-relaxed">
                Looks like you haven't added any courses to your cart yet. Start exploring our amazing collection of courses!
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                <a
                    href="/courses"
                    className="flex items-center gap-2 bg-gradient-to-r from-red-600 to-pink-600 hover:from-red-700 hover:to-pink-700 text-white px-8 py-3 rounded-2xl font-semibold shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
                >
                    <BookOpen className="h-5 w-5" />
                    Browse Courses
                </a>

                <a
                    href="/"
                    className="flex items-center gap-2 bg-white dark:bg-gray-800 hover:bg-gray-50 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300 px-8 py-3 rounded-2xl font-semibold shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 border border-gray-200 dark:border-gray-600"
                >
                    <Home className="h-5 w-5" />
                    Back to Home
                </a>
            </div>
        </div>
    );
};

export const EmptyWishlist = () => {
    return (
        <div className="text-center py-16 px-4">
            <div className="relative inline-block mb-8">
                <div className="w-24 h-24 bg-gradient-to-br from-pink-100 to-red-100 dark:from-pink-900/30 dark:to-red-900/30 rounded-full flex items-center justify-center mx-auto mb-6 relative">
                    <BookOpen className="h-12 w-12 text-pink-500 dark:text-pink-400" />
                    <div className="absolute -top-2 -right-2 w-8 h-8 bg-gradient-to-r from-red-400 to-pink-500 rounded-full flex items-center justify-center animate-pulse">
                        <Sparkles className="h-4 w-4 text-white" />
                    </div>
                </div>
            </div>

            <h3 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
                Your wishlist is empty
            </h3>

            <p className="text-lg text-gray-600 dark:text-gray-400 mb-8 max-w-md mx-auto leading-relaxed">
                Save courses you're interested in to your wishlist. They'll appear here for easy access later!
            </p>

            <a
                href="/courses"
                className="inline-flex items-center gap-2 bg-gradient-to-r from-pink-600 to-red-600 hover:from-pink-700 hover:to-red-700 text-white px-8 py-3 rounded-2xl font-semibold shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
            >
                <BookOpen className="h-5 w-5" />
                Explore Courses
            </a>
        </div>
    );
};

export const NoSearchResults = ({ searchTerm, onClearSearch }) => {
    return (
        <div className="text-center py-16 px-4">
            <div className="relative inline-block mb-8">
                <div className="w-24 h-24 bg-gradient-to-br from-blue-100 to-indigo-100 dark:from-blue-900/30 dark:to-indigo-900/30 rounded-full flex items-center justify-center mx-auto mb-6 relative">
                    <Search className="h-12 w-12 text-blue-500 dark:text-blue-400" />
                </div>
            </div>

            <h3 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
                No results found
            </h3>

            <p className="text-lg text-gray-600 dark:text-gray-400 mb-8 max-w-md mx-auto leading-relaxed">
                We couldn't find any courses matching "{searchTerm}". Try using different keywords or browse our categories.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                <button
                    onClick={onClearSearch}
                    className="flex items-center gap-2 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white px-8 py-3 rounded-2xl font-semibold shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
                >
                    <Search className="h-5 w-5" />
                    Clear Search
                </button>

                <a
                    href="/courses"
                    className="flex items-center gap-2 bg-white dark:bg-gray-800 hover:bg-gray-50 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300 px-8 py-3 rounded-2xl font-semibold shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 border border-gray-200 dark:border-gray-600"
                >
                    <BookOpen className="h-5 w-5" />
                    Browse All Courses
                </a>
            </div>
        </div>
    );
};
