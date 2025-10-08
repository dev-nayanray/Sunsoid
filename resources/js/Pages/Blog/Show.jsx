import { Head } from '@inertiajs/react';
import AppLayout from '@/Layouts/AppLayout';

export default function BlogShow({ blog }) {
    return (
        <AppLayout>
            <Head title={blog.title} />
            <section className="py-16 px-6 max-w-5xl mx-auto">
                <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-6">{blog.title}</h1>
                <div className="flex items-center gap-4 mb-8 text-gray-500 dark:text-gray-400">
                    <span>By {blog.author}</span>
                    <span>•</span>
                    <span>{new Date(blog.created_at).toLocaleDateString()}</span>
                    <span>•</span>
                    <span>Category: {blog.category}</span>
                </div>
                {blog.image && (
                    <img src={blog.image} alt={blog.title} className="w-full h-80 object-cover rounded-2xl mb-8" />
                )}
                <div className="prose dark:prose-invert max-w-full text-gray-700 dark:text-gray-300" dangerouslySetInnerHTML={{ __html: blog.content }} />
            </section>
        </AppLayout>
    );
}
