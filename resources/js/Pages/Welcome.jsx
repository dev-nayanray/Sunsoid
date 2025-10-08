import { Head } from "@inertiajs/react";
import AppLayout from "@/Layouts/AppLayout";

export default function Home({ courses }) {
    return (
        <AppLayout>
            <Head title="Sunsoid Language Academy" />

            {/* Hero Section */}
            <section className="flex flex-col items-center justify-center text-center px-6 py-20 bg-gray-50 dark:bg-gray-900">
                <h1 className="text-4xl md:text-6xl font-bold text-gray-900 dark:text-white mb-6">
                    Welcome to Sunsoid Language Academy
                </h1>
                <p className="text-lg md:text-xl text-gray-600 dark:text-gray-300 max-w-2xl mb-8">
                    Learn Japanese and other international languages with expert guidance.
                    Prepare for exams and achieve your visa goals.
                </p>
                <div className="flex gap-4">
                    <a
                        href="/courses"
                        className="px-6 py-3 rounded-lg bg-red-600 text-white font-semibold hover:bg-red-700 transition"
                    >
                        Explore Courses
                    </a>
                    <a
                        href="/contact"
                        className="px-6 py-3 rounded-lg border border-gray-300 dark:border-gray-700 text-gray-700 dark:text-gray-200 font-semibold hover:bg-gray-100 dark:hover:bg-gray-800 transition"
                    >
                        Contact Us
                    </a>
                </div>
            </section>

            {/* Courses / Shop Section */}
            <section className="py-16 px-6 max-w-7xl mx-auto">
                <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-10 text-center">
                    Our Courses
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
                    {courses.map((course) => (
                        <div
                            key={course.id}
                            className="bg-white dark:bg-gray-800 shadow-lg rounded-2xl overflow-hidden hover:shadow-2xl transition"
                        >
                            <img
                                src={course.image}
                                alt={course.title}
                                className="w-full h-48 object-cover"
                            />
                            <div className="p-4 flex flex-col justify-between h-full">
                                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                                    {course.title}
                                </h3>
                                <p className="text-gray-600 dark:text-gray-300 text-sm mb-4">
                                    {course.description}
                                </p>
                                <div className="flex justify-between items-center">
                                    <span className="font-bold text-indigo-600 dark:text-indigo-400">
                                        ${course.price}
                                    </span>
                                    <form method="POST" action={`/cart/add/${course.id}`}>
                                        <input type="hidden" name="_token" value={document.querySelector('meta[name="csrf-token"]').getAttribute('content')} />
                                        <button type="submit" className="px-4 py-2 bg-red-600 text-white rounded-lg font-medium hover:bg-red-700 transition">
                                            Add to Cart
                                        </button>
                                    </form>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            {/* Call-to-action */}
            <section className="py-20 bg-indigo-600 dark:bg-indigo-700 text-white text-center">
                <h2 className="text-3xl font-bold mb-4">
                    Ready to start learning?
                </h2>
                <p className="mb-6">
                    Enroll in a course today and take the first step toward your language goals!
                </p>
                <a
                    href="/checkout"
                    className="px-8 py-4 bg-white text-indigo-700 font-semibold rounded-lg hover:bg-gray-100 transition"
                >
                    Go to Cart
                </a>
            </section>
        </AppLayout>
    );
}
