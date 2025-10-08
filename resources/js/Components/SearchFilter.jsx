import { Search, Filter } from "lucide-react";

export default function SearchFilter({ search, setSearch, category, setCategory, categories }) {
    const categoryLabels = {
        all: "All Courses",
        beginner: "Beginner",
        jlpt: "JLPT Prep",
        business: "Business",
        visa: "Visa Support"
    };

    return (
        <div className="bg-white dark:bg-gray-900 rounded-3xl shadow-xl border border-gray-100 dark:border-gray-800 p-6">
            <div className="flex flex-col lg:flex-row gap-4 items-center">
                {/* Search Input */}
                <div className="relative flex-1 w-full lg:max-w-md">
                    <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" aria-hidden="true" />
                    <input
                        type="text"
                        placeholder="Search courses, topics, or skills..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        className="w-full pl-12 pr-4 py-3 border border-gray-200 dark:border-gray-700 rounded-2xl focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent bg-gray-50 dark:bg-gray-800 text-gray-900 dark:text-white transition-all duration-200"
                        aria-label="Search courses"
                        role="searchbox"
                    />
                </div>

                {/* Category Filter */}
                <div className="relative w-full lg:w-64">
                    <Filter className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" aria-hidden="true" />
                    <select
                        value={category}
                        onChange={(e) => setCategory(e.target.value)}
                        className="w-full pl-12 pr-4 py-3 border border-gray-200 dark:border-gray-700 rounded-2xl focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent bg-gray-50 dark:bg-gray-800 text-gray-900 dark:text-white appearance-none cursor-pointer transition-all duration-200"
                        aria-label="Filter courses by category"
                    >
                        {categories.map(cat => (
                            <option key={cat} value={cat}>
                                {categoryLabels[cat] || cat.charAt(0).toUpperCase() + cat.slice(1)}
                            </option>
                        ))}
                    </select>
                    <div className="absolute right-4 top-1/2 transform -translate-y-1/2 pointer-events-none" aria-hidden="true">
                        <svg className="h-4 w-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                        </svg>
                    </div>
                </div>

                {/* Results Count */}
                <div className="text-sm text-gray-600 dark:text-gray-400 whitespace-nowrap" role="status" aria-live="polite">
                    {search || category !== 'all' ? 'Filtered results' : 'All courses'}
                </div>
            </div>
        </div>
    );
}
