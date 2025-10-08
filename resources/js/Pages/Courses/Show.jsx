import { Head } from "@inertiajs/react";
import { useState, useEffect } from "react";
import AppLayout from "@/Layouts/AppLayout";
import { Star, Clock, Users, BookOpen, CheckCircle, Award, Play, Heart, Share2, ShoppingCart, CreditCard, ArrowLeft, Sparkles } from "lucide-react";

export default function Show({ course, csrf_token, relatedCourses = [] }) {
    const [isVisible, setIsVisible] = useState(false);
    const [activeTab, setActiveTab] = useState('overview');
    const [isWishlisted, setIsWishlisted] = useState(false);

    useEffect(() => {
        setIsVisible(true);
    }, []);

    const handleShare = () => {
        if (navigator.share) {
            navigator.share({
                title: course.title,
                text: course.description,
                url: window.location.href,
            });
        } else {
            navigator.clipboard.writeText(window.location.href);
            // You could add a toast notification here
        }
    };

    const tabs = [
        { id: 'overview', label: 'Overview', icon: BookOpen },
        { id: 'curriculum', label: 'Curriculum', icon: CheckCircle },
        { id: 'instructor', label: 'Instructor', icon: Award },
        { id: 'reviews', label: 'Reviews', icon: Star },
    ];

    return (
        <AppLayout>
            <Head title={course.title} />

            {/* Breadcrumb */}
            <div className="bg-gray-50 dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
                    <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
                        <a href="/courses" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">
                            Courses
                        </a>
                        <span>/</span>
                        <span className="text-gray-900 dark:text-white font-medium">{course.title}</span>
                    </div>
                </div>
            </div>

            {/* Enhanced Hero Section */}
            <div className="relative bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-600 text-white overflow-hidden">
                {/* Animated Background Elements */}
                <div className="absolute inset-0">
                    <div className="absolute top-20 left-10 w-72 h-72 bg-white/10 rounded-full blur-3xl animate-pulse"></div>
                    <div className="absolute bottom-20 right-10 w-96 h-96 bg-white/5 rounded-full blur-3xl animate-pulse delay-1000"></div>
                </div>

                <div className="absolute inset-0 bg-black/20"></div>
                <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
                    <div className={`transform transition-all duration-1000 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
                        <div className="flex flex-col lg:flex-row gap-12 items-start">
                            {/* Course Image */}
                            <div className="flex-shrink-0">
                                <div className="relative group">
                                    <img
                                        src={course.image}
                                        alt={course.title}
                                        className="w-full lg:w-96 h-64 lg:h-72 object-cover rounded-3xl shadow-2xl"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent rounded-3xl"></div>
                                    <button className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-white/20 backdrop-blur-sm rounded-full p-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                                        <Play className="h-8 w-8 text-white" />
                                    </button>
                                </div>
                            </div>

                            {/* Course Info */}
                            <div className="flex-1">
                                <div className="flex items-center gap-2 mb-4">
                                    <span className="bg-white/15 backdrop-blur-sm text-white px-3 py-1 rounded-full text-sm font-medium border border-white/20">
                                        {course.level || 'Beginner'}
                                    </span>
                                    <span className="bg-white/15 backdrop-blur-sm text-white px-3 py-1 rounded-full text-sm font-medium border border-white/20">
                                        {course.category || 'Language'}
                                    </span>
                                </div>

                                <h1 className="text-4xl lg:text-5xl font-bold mb-6 bg-gradient-to-r from-white via-indigo-100 to-purple-200 bg-clip-text text-transparent leading-tight">
                                    {course.title}
                                </h1>

                                <p className="text-xl text-indigo-100 mb-8 leading-relaxed">
                                    {course.description}
                                </p>

                                {/* Course Stats */}
                                <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                                    <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-4 border border-white/20">
                                        <Star className="h-6 w-6 text-yellow-300 mb-2" />
                                        <div className="text-2xl font-bold text-white">{course.rating || '4.8'}</div>
                                        <div className="text-indigo-200 text-sm">Rating</div>
                                    </div>
                                    <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-4 border border-white/20">
                                        <Users className="h-6 w-6 text-blue-300 mb-2" />
                                        <div className="text-2xl font-bold text-white">{course.students || '1,234'}</div>
                                        <div className="text-indigo-200 text-sm">Students</div>
                                    </div>
                                    <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-4 border border-white/20">
                                        <Clock className="h-6 w-6 text-green-300 mb-2" />
                                        <div className="text-2xl font-bold text-white">{course.duration || '8 weeks'}</div>
                                        <div className="text-indigo-200 text-sm">Duration</div>
                                    </div>
                                    <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-4 border border-white/20">
                                        <BookOpen className="h-6 w-6 text-purple-300 mb-2" />
                                        <div className="text-2xl font-bold text-white">{course.lessons || '24'}</div>
                                        <div className="text-indigo-200 text-sm">Lessons</div>
                                    </div>
                                </div>

                                {/* Price and Actions */}
                                <div className="flex flex-col sm:flex-row gap-4 items-center">
                                    <div className="text-center sm:text-left">
                                        <span className="text-4xl font-bold text-white">${course.price}</span>
                                        {course.original_price && (
                                            <span className="text-indigo-200 line-through ml-3">${course.original_price}</span>
                                        )}
                                    </div>
                                    <div className="flex gap-3">
                                        <button className="bg-white/15 backdrop-blur-sm hover:bg-white/25 text-white p-3 rounded-2xl transition-all duration-300 border border-white/20">
                                            <Heart className={`h-6 w-6 ${isWishlisted ? 'fill-red-500 text-red-500' : ''}`} onClick={() => setIsWishlisted(!isWishlisted)} />
                                        </button>
                                        <button
                                            onClick={handleShare}
                                            className="bg-white/15 backdrop-blur-sm hover:bg-white/25 text-white p-3 rounded-2xl transition-all duration-300 border border-white/20"
                                        >
                                            <Share2 className="h-6 w-6" />
                                        </button>
                                    </div>
                                </div>

                                {/* Action Buttons */}
                                <div className="flex flex-col sm:flex-row gap-4 mt-8">
                                    <form method="POST" action={`/cart/add/${course.id}`} className="flex-1">
                                        <input type="hidden" name="_token" value={csrf_token} />
                                        <button className="w-full bg-gradient-to-r from-red-500 to-pink-600 hover:from-red-600 hover:to-pink-700 text-white font-bold py-4 px-8 rounded-2xl transition-all duration-300 flex items-center justify-center gap-3 shadow-lg hover:shadow-xl">
                                            <ShoppingCart className="h-6 w-6" />
                                            Add to Cart
                                        </button>
                                    </form>
                                    <a
                                        href={`/checkout?course=${course.id}`}
                                        className="flex-1 bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 text-white font-bold py-4 px-8 rounded-2xl transition-all duration-300 flex items-center justify-center gap-3 shadow-lg hover:shadow-xl text-center"
                                    >
                                        <CreditCard className="h-6 w-6" />
                                        Buy Now
                                    </a>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Course Details Tabs */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
                <div className="bg-white dark:bg-gray-800 rounded-3xl shadow-xl border border-gray-100 dark:border-gray-700 overflow-hidden">
                    {/* Tab Navigation */}
                    <div className="border-b border-gray-200 dark:border-gray-700">
                        <nav className="flex space-x-8 px-8">
                            {tabs.map((tab) => {
                                const IconComponent = tab.icon;
                                return (
                                    <button
                                        key={tab.id}
                                        onClick={() => setActiveTab(tab.id)}
                                        className={`py-4 px-1 border-b-2 font-medium text-sm flex items-center gap-2 transition-colors duration-300 ${
                                            activeTab === tab.id
                                                ? 'border-indigo-500 text-indigo-600 dark:text-indigo-400'
                                                : 'border-transparent text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-300'
                                        }`}
                                    >
                                        <IconComponent className="h-4 w-4" />
                                        {tab.label}
                                    </button>
                                );
                            })}
                        </nav>
                    </div>

                    {/* Tab Content */}
                    <div className="p-8">
                        {activeTab === 'overview' && (
                            <div className="prose dark:prose-invert max-w-none">
                                <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">Course Overview</h3>
                                <div className="grid md:grid-cols-2 gap-8">
                                    <div>
                                        <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">What You'll Learn</h4>
                                        <ul className="space-y-3">
                                            {course.learning_points?.map((point, index) => (
                                                <li key={index} className="flex items-start gap-3">
                                                    <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                                                    <span className="text-gray-700 dark:text-gray-300">{point}</span>
                                                </li>
                                            )) || (
                                                <>
                                                    <li className="flex items-start gap-3">
                                                        <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                                                        <span className="text-gray-700 dark:text-gray-300">Master fundamental concepts and techniques</span>
                                                    </li>
                                                    <li className="flex items-start gap-3">
                                                        <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                                                        <span className="text-gray-700 dark:text-gray-300">Practice with real-world examples</span>
                                                    </li>
                                                    <li className="flex items-start gap-3">
                                                        <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                                                        <span className="text-gray-700 dark:text-gray-300">Build practical projects</span>
                                                    </li>
                                                </>
                                            )}
                                        </ul>
                                    </div>
                                    <div>
                                        <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Requirements</h4>
                                        <ul className="space-y-2 text-gray-700 dark:text-gray-300">
                                            <li>• Basic computer skills</li>
                                            <li>• No prior experience required</li>
                                            <li>• Enthusiasm to learn</li>
                                        </ul>
                                    </div>
                                </div>
                            </div>
                        )}

                        {activeTab === 'curriculum' && (
                            <div>
                                <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">Course Curriculum</h3>
                                <div className="space-y-4">
                                    {course.curriculum?.map((section, index) => (
                                        <div key={index} className="border border-gray-200 dark:border-gray-700 rounded-2xl p-6">
                                            <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">{section.title}</h4>
                                            <div className="space-y-2">
                                                {section.lessons?.map((lesson, lessonIndex) => (
                                                    <div key={lessonIndex} className="flex items-center gap-3 p-3 bg-gray-50 dark:bg-gray-700/50 rounded-xl">
                                                        <Play className="h-4 w-4 text-indigo-500" />
                                                        <span className="text-gray-700 dark:text-gray-300">{lesson}</span>
                                                        <span className="ml-auto text-sm text-gray-500">{lesson.duration || '10 min'}</span>
                                                    </div>
                                                ))}
                                            </div>
                                        </div>
                                    )) || (
                                        <div className="text-center py-8">
                                            <BookOpen className="h-16 w-16 text-gray-400 mx-auto mb-4" />
                                            <p className="text-gray-600 dark:text-gray-400">Curriculum details will be available soon.</p>
                                        </div>
                                    )}
                                </div>
                            </div>
                        )}

                        {activeTab === 'instructor' && (
                            <div>
                                <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">About the Instructor</h3>
                                <div className="flex items-start gap-6">
                                    <div className="w-20 h-20 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-full flex items-center justify-center text-white text-2xl font-bold">
                                        {course.instructor?.name?.charAt(0) || 'T'}
                                    </div>
                                    <div className="flex-1">
                                        <h4 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                                            {course.instructor?.name || 'Expert Instructor'}
                                        </h4>
                                        <p className="text-gray-600 dark:text-gray-400 mb-4">
                                            {course.instructor?.bio || 'Experienced language instructor with years of teaching experience.'}
                                        </p>
                                        <div className="flex gap-6 text-sm text-gray-500">
                                            <span>{course.instructor?.courses || '15'} Courses</span>
                                            <span>{course.instructor?.students || '10k+'} Students</span>
                                            <span>{course.instructor?.rating || '4.9'} Rating</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )}

                        {activeTab === 'reviews' && (
                            <div>
                                <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">Student Reviews</h3>
                                <div className="space-y-6">
                                    {course.reviews?.map((review, index) => (
                                        <div key={index} className="border border-gray-200 dark:border-gray-700 rounded-2xl p-6">
                                            <div className="flex items-start gap-4">
                                                <div className="w-12 h-12 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-full flex items-center justify-center text-white font-bold">
                                                    {review.name.charAt(0)}
                                                </div>
                                                <div className="flex-1">
                                                    <div className="flex items-center gap-2 mb-2">
                                                        <h5 className="font-semibold text-gray-900 dark:text-white">{review.name}</h5>
                                                        <div className="flex">
                                                            {[...Array(5)].map((_, i) => (
                                                                <Star key={i} className={`h-4 w-4 ${i < review.rating ? 'text-yellow-400 fill-current' : 'text-gray-300'}`} />
                                                            ))}
                                                        </div>
                                                    </div>
                                                    <p className="text-gray-600 dark:text-gray-400">{review.comment}</p>
                                                </div>
                                            </div>
                                        </div>
                                    )) || (
                                        <div className="text-center py-8">
                                            <Star className="h-16 w-16 text-gray-400 mx-auto mb-4" />
                                            <p className="text-gray-600 dark:text-gray-400">No reviews yet. Be the first to review this course!</p>
                                        </div>
                                    )}
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </div>

            {/* Related Courses */}
            {relatedCourses.length > 0 && (
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
                    <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-8">Related Courses</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {relatedCourses.slice(0, 3).map((relatedCourse) => (
                            <div key={relatedCourse.id} className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden border border-gray-100 dark:border-gray-700 group">
                                <img
                                    src={relatedCourse.image}
                                    alt={relatedCourse.title}
                                    className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                                />
                                <div className="p-6">
                                    <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2 group-hover:text-indigo-600 transition-colors">
                                        {relatedCourse.title}
                                    </h3>
                                    <p className="text-gray-600 dark:text-gray-300 text-sm mb-4 line-clamp-2">
                                        {relatedCourse.description}
                                    </p>
                                    <div className="flex items-center justify-between">
                                        <span className="text-indigo-600 font-bold">${relatedCourse.price}</span>
                                        <a
                                            href={`/courses/${relatedCourse.slug}`}
                                            className="text-sm text-indigo-600 dark:text-indigo-400 hover:underline"
                                        >
                                            View Course
                                        </a>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            )}
        </AppLayout>
    );
}
