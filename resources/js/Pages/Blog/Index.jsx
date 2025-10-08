import { Head, Link } from '@inertiajs/react';
import AppLayout from '@/Layouts/AppLayout';

export default function BlogIndex({ blogs }) {
    return (
        <AppLayout>
            <Head title="Blog" />
            <section className="py-16 px-6 max-w-7xl mx-auto">
                <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-8 text-center">Our Blog</h1>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {blogs.map((blog) => (
                        <Link
                            key={blog.id}
                            href={`/blog/${blog.slug}`}
                            className="bg-white dark:bg-gray-800 rounded-3xl shadow-lg overflow-hidden hover:shadow-2xl transition transform hover:-translate-y-1"
                        >
                            <img src={blog.image} alt={blog.title} className="w-full h-48 object-cover" />
                            <div className="p-5">
                                <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">{blog.title}</h3>
                                <p className="text-gray-600 dark:text-gray-300 text-sm line-clamp-3">{blog.excerpt}</p>
                                <span className="text-indigo-600 font-semibold mt-3 block">Read More →</span>
                            </div>
                        </Link>
                    ))}
                </div>
            </section>
        </AppLayout>
    );
}
