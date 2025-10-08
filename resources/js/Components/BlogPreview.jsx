import { Link } from '@inertiajs/react';
import { Clock, User, ArrowRight } from 'lucide-react';

export default function BlogPreview({ posts }) {
    if (!posts || posts.length === 0) {
        return (
            <div className="text-center text-gray-500 dark:text-gray-400 py-12">
                No blog posts available.
            </div>
        );
    }

    const isPremium = (category) => category === 'Business';

    // Mock reading time calculation
    const getReadingTime = (excerpt) => {
        const wordsPerMinute = 200;
        const words = excerpt.split(' ').length;
        return Math.ceil(words / wordsPerMinute);
    };

    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {posts.map((post) => (
                <div
                    key={post.id}
                    className={`group relative bg-gradient-to-br from-white to-gray-50 dark:from-gray-800 dark:to-gray-900 rounded-2xl shadow-lg overflow-hidden transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl ${
                        isPremium(post.category)
                            ? 'ring-2 ring-offset-2 ring-yellow-400 dark:ring-yellow-500'
                            : 'hover:ring-2 hover:ring-indigo-300'
                    }`}
                >
                    {/* Image + Content link */}
                    <Link href={`/blog/${post.slug}`} className="block">
                        <div className="relative overflow-hidden">
                            <img
                                src={post.image}
                                alt={post.title}
                                className="w-full h-52 object-cover transition-transform duration-700 group-hover:scale-105 group-hover:rotate-1"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

                            {/* Badges */}
                            <div className="absolute top-4 left-4 flex flex-col gap-2">
                                <span className="bg-gradient-to-r from-indigo-500 to-purple-600 text-white px-3 py-1 rounded-full text-xs font-semibold shadow-lg">
                                    {post.category}
                                </span>
                                {isPremium(post.category) && (
                                    <span className="bg-gradient-to-r from-yellow-400 via-yellow-500 to-yellow-600 text-black px-3 py-1 rounded-full text-xs font-bold shadow-lg animate-pulse">
                                        ⭐ Premium
                                    </span>
                                )}
                            </div>

                            {/* Date + Reading time */}
                            <div className="absolute top-4 right-4 flex flex-col gap-2">
                                <span className="bg-black/70 text-white px-3 py-1 rounded-full text-xs shadow-lg backdrop-blur-sm">
                                    {new Date(post.created_at).toLocaleDateString()}
                                </span>
                                <span className="bg-black/70 text-white px-3 py-1 rounded-full text-xs shadow-lg backdrop-blur-sm flex items-center gap-1">
                                    <Clock className="w-3 h-3" />
                                    {getReadingTime(post.excerpt)} min
                                </span>
                            </div>
                        </div>

                        <div className="p-6">
                            <h3 className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white mb-3 group-hover:text-indigo-600 transition-colors duration-300 line-clamp-2">
                                {post.title}
                            </h3>
                            <p className="text-gray-600 dark:text-gray-300 text-sm mb-4 line-clamp-3">
                                {post.excerpt}
                            </p>
                        </div>
                    </Link>

                    {/* Footer with Author + Button */}
                    <div className="px-6 pb-6 flex items-center justify-between">
                        <div className="flex items-center gap-2 text-gray-500 dark:text-gray-400 text-sm">
                            <User className="w-4 h-4" />
                            <span>{post.author}</span>
                        </div>
                        <Link
                            href={`/blog/${post.slug}`}
                            className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-all duration-300 shadow-md hover:shadow-lg transform hover:scale-105 flex items-center gap-2"
                        >
                            <span>Read More</span>
                            <ArrowRight className="w-4 h-4" />
                        </Link>
                    </div>

                    {/* Subtle hover overlay */}
                    <div className="absolute inset-0 bg-gradient-to-r from-indigo-500/10 to-purple-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"></div>
                </div>
            ))}
        </div>
    );
}
