import { useState } from "react";
import { ChevronLeft, ChevronRight, Quote, TrendingUp, Clock, Target } from "lucide-react";

export default function SuccessStories() {
    const [currentStory, setCurrentStory] = useState(0);

    const stories = [
        {
            name: "Sarah Chen",
            role: "Software Engineer",
            avatar: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRdF93my5cnG_tbvUlY7iXuoHv-p6fbJEL6JA&s",
            course: "Business Japanese Intensive",
            duration: "6 months",
            before: {
                jlpt: "N4",
                speaking: "Basic",
                confidence: "Low"
            },
            after: {
                jlpt: "N2",
                speaking: "Fluent",
                confidence: "High"
            },
            achievements: [
                "Promoted to Japan team lead",
                "Successfully negotiated with Japanese clients",
                "95% on JLPT N2 exam"
            ],
            quote: "Sunsoid transformed my career. The instructors didn't just teach language, they taught me how to communicate effectively in a Japanese business environment. The results speak for themselves!",
            metrics: {
                score: "+300%",
                time: "6 months",
                improvement: "N4 → N2"
            }
        },
        {
            name: "Michael Rodriguez",
            role: "Graduate Student",
            avatar: "https://www.fastweb.com/uploads/article_photo/photo/2036641/10-ways-to-be-a-better-student.jpeg",
            course: "JLPT N1 Master Course",
            duration: "8 months",
            before: {
                jlpt: "N3",
                speaking: "Intermediate",
                confidence: "Medium"
            },
            after: {
                jlpt: "N1",
                speaking: "Native-like",
                confidence: "Very High"
            },
            achievements: [
                "Accepted to University of Tokyo",
                "Published research in Japanese",
                "98% on JLPT N1 exam"
            ],
            quote: "The structured approach and expert guidance at Sunsoid made the impossible possible. I went from struggling with N3 to acing N1 in just 8 months. The investment was worth every penny!",
            metrics: {
                score: "+400%",
                time: "8 months",
                improvement: "N3 → N1"
            }
        },
        {
            name: "Emily Watson",
            role: "Marketing Manager",
            avatar: "https://www.tdsb.on.ca/portals/0/images/GettyImages.jpg",
            course: "Working Holiday Visa Prep",
            duration: "4 months",
            before: {
                jlpt: "N5",
                speaking: "Beginner",
                confidence: "Very Low"
            },
            after: {
                jlpt: "N3",
                speaking: "Conversational",
                confidence: "High"
            },
            achievements: [
                "Successfully obtained working holiday visa",
                "Secured job in Tokyo marketing firm",
                "Built network of Japanese friends"
            ],
            quote: "I was terrified about moving to Japan with minimal language skills. Sunsoid's visa preparation course gave me the confidence and skills I needed. Now I'm living my dream in Tokyo!",
            metrics: {
                score: "+500%",
                time: "4 months",
                improvement: "N5 → N3"
            }
        }
    ];

    const nextStory = () => {
        setCurrentStory((prev) => (prev + 1) % stories.length);
    };

    const prevStory = () => {
        setCurrentStory((prev) => (prev - 1 + stories.length) % stories.length);
    };

    const current = stories[currentStory];

    return (
        <section className="py-20 px-6 max-w-7xl mx-auto">
            {/* Header */}
            <div className="text-center mb-16">
                <div className="inline-flex items-center gap-2 bg-gradient-to-r from-green-100 to-emerald-100 dark:from-green-900/30 dark:to-emerald-900/30 rounded-full px-6 py-3 mb-6">
                    <TrendingUp className="w-4 h-4 text-green-600" />
                    <span className="text-sm font-semibold text-green-700 dark:text-green-300">Success Stories</span>
                </div>
                <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-6">
                    Real <span className="bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent">Results</span> from Real Students
                </h2>
                <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto leading-relaxed">
                    Discover how our students transformed their language skills and achieved their dreams with Sunsoid's proven methodology.
                </p>
            </div>

            {/* Main Story Display */}
            <div className="relative max-w-6xl mx-auto">
                {/* Story Card */}
                <div className="bg-white dark:bg-gray-800/50 backdrop-blur-sm rounded-3xl shadow-2xl overflow-hidden border border-gray-100 dark:border-gray-700">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-0">
                        {/* Left Side - Story Content */}
                        <div className="p-8 md:p-12">
                            {/* Quote Icon */}
                            <div className="mb-6">
                                <Quote className="w-12 h-12 text-indigo-500 opacity-60" />
                            </div>

                            {/* Quote */}
                            <blockquote className="text-xl md:text-2xl text-gray-700 dark:text-gray-200 leading-relaxed mb-8 font-medium">
                                "{current.quote}"
                            </blockquote>

                            {/* Author Info */}
                            <div className="flex items-center gap-4 mb-8">
                                <img
                                    src={current.avatar}
                                    alt={current.name}
                                    className="w-16 h-16 rounded-full object-cover border-4 border-indigo-100 dark:border-indigo-900"
                                />
                                <div>
                                    <h4 className="font-bold text-xl text-gray-900 dark:text-white">
                                        {current.name}
                                    </h4>
                                    <p className="text-indigo-600 dark:text-indigo-400 font-medium">
                                        {current.role}
                                    </p>
                                </div>
                            </div>

                            {/* Course Info */}
                            <div className="bg-gradient-to-r from-indigo-50 to-purple-50 dark:from-indigo-900/20 dark:to-purple-900/20 rounded-2xl p-6 mb-8">
                                <h5 className="font-bold text-gray-900 dark:text-white mb-2">Course Taken</h5>
                                <p className="text-indigo-600 dark:text-indigo-400 font-semibold">{current.course}</p>
                                <p className="text-gray-600 dark:text-gray-300 text-sm mt-1">Duration: {current.duration}</p>
                            </div>

                            {/* Achievements */}
                            <div>
                                <h5 className="font-bold text-gray-900 dark:text-white mb-4">Key Achievements</h5>
                                <ul className="space-y-2">
                                    {current.achievements.map((achievement, idx) => (
                                        <li key={idx} className="flex items-start gap-3">
                                            <div className="w-2 h-2 bg-green-500 rounded-full mt-2 flex-shrink-0"></div>
                                            <span className="text-gray-600 dark:text-gray-300">{achievement}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>

                        {/* Right Side - Progress Metrics */}
                        <div className="bg-gradient-to-br from-indigo-600 to-purple-600 p-8 md:p-12 text-white relative overflow-hidden">
                            {/* Background decoration */}
                            <div className="absolute -top-16 -right-16 w-48 h-48 bg-white/10 rounded-full animate-pulse"></div>
                            <div className="absolute -bottom-16 -left-16 w-64 h-64 bg-white/5 rounded-full animate-pulse"></div>

                            <div className="relative z-10">
                                <h3 className="text-2xl font-bold mb-8">Transformation Metrics</h3>

                                {/* Before/After Comparison */}
                                <div className="space-y-6 mb-8">
                                    <div>
                                        <h4 className="font-semibold mb-3 opacity-90">Before Sunsoid</h4>
                                        <div className="grid grid-cols-1 gap-3">
                                            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
                                                <div className="flex items-center gap-2 mb-1">
                                                    <Target className="w-4 h-4" />
                                                    <span className="text-sm opacity-90">JLPT Level</span>
                                                </div>
                                                <span className="font-bold text-lg">{current.before.jlpt}</span>
                                            </div>
                                            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
                                                <div className="flex items-center gap-2 mb-1">
                                                    <Clock className="w-4 h-4" />
                                                    <span className="text-sm opacity-90">Speaking</span>
                                                </div>
                                                <span className="font-bold text-lg">{current.before.speaking}</span>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="text-center">
                                        <TrendingUp className="w-8 h-8 mx-auto mb-2 opacity-60" />
                                        <span className="text-sm opacity-75">Transformation</span>
                                    </div>

                                    <div>
                                        <h4 className="font-semibold mb-3 opacity-90">After Sunsoid</h4>
                                        <div className="grid grid-cols-1 gap-3">
                                            <div className="bg-white/20 backdrop-blur-sm rounded-xl p-4">
                                                <div className="flex items-center gap-2 mb-1">
                                                    <Target className="w-4 h-4" />
                                                    <span className="text-sm opacity-90">JLPT Level</span>
                                                </div>
                                                <span className="font-bold text-lg">{current.after.jlpt}</span>
                                            </div>
                                            <div className="bg-white/20 backdrop-blur-sm rounded-xl p-4">
                                                <div className="flex items-center gap-2 mb-1">
                                                    <Clock className="w-4 h-4" />
                                                    <span className="text-sm opacity-90">Speaking</span>
                                                </div>
                                                <span className="font-bold text-lg">{current.after.speaking}</span>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                {/* Key Metrics */}
                                <div className="grid grid-cols-3 gap-4">
                                    <div className="text-center">
                                        <div className="text-2xl font-bold mb-1">{current.metrics.score}</div>
                                        <div className="text-xs opacity-75">Score Improvement</div>
                                    </div>
                                    <div className="text-center">
                                        <div className="text-2xl font-bold mb-1">{current.metrics.time}</div>
                                        <div className="text-xs opacity-75">Time to Success</div>
                                    </div>
                                    <div className="text-center">
                                        <div className="text-2xl font-bold mb-1">{current.metrics.improvement}</div>
                                        <div className="text-xs opacity-75">Level Jump</div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Navigation */}
                <div className="flex justify-center items-center gap-4 mt-8">
                    <button
                        onClick={prevStory}
                        className="w-12 h-12 bg-white dark:bg-gray-800 rounded-full shadow-lg hover:shadow-xl transition-all duration-200 flex items-center justify-center text-gray-700 dark:text-gray-300 hover:text-indigo-600 dark:hover:text-indigo-400 focus:outline-none focus:ring-4 focus:ring-indigo-500/20"
                    >
                        <ChevronLeft className="w-6 h-6" />
                    </button>

                    {/* Dots */}
                    <div className="flex gap-2">
                        {stories.map((_, idx) => (
                            <button
                                key={idx}
                                onClick={() => setCurrentStory(idx)}
                                className={`w-3 h-3 rounded-full transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 ${
                                    idx === currentStory
                                        ? 'bg-indigo-600 dark:bg-indigo-400'
                                        : 'bg-gray-300 dark:bg-gray-600 hover:bg-gray-400 dark:hover:bg-gray-500'
                                }`}
                            />
                        ))}
                    </div>

                    <button
                        onClick={nextStory}
                        className="w-12 h-12 bg-white dark:bg-gray-800 rounded-full shadow-lg hover:shadow-xl transition-all duration-200 flex items-center justify-center text-gray-700 dark:text-gray-300 hover:text-indigo-600 dark:hover:text-indigo-400 focus:outline-none focus:ring-4 focus:ring-indigo-500/20"
                    >
                        <ChevronRight className="w-6 h-6" />
                    </button>
                </div>
            </div>

            {/* Bottom Stats */}
            <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
                <div className="text-center p-6 bg-gradient-to-br from-green-50 to-emerald-50 dark:from-green-900/20 dark:to-emerald-900/20 rounded-2xl">
                    <div className="text-3xl font-bold text-green-600 dark:text-green-400 mb-2">95%</div>
                    <div className="text-gray-600 dark:text-gray-300 text-sm font-medium">Success Rate</div>
                </div>
                <div className="text-center p-6 bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/20 rounded-2xl">
                    <div className="text-3xl font-bold text-blue-600 dark:text-blue-400 mb-2">500+</div>
                    <div className="text-gray-600 dark:text-gray-300 text-sm font-medium">Visa Approvals</div>
                </div>
                <div className="text-center p-6 bg-gradient-to-br from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20 rounded-2xl">
                    <div className="text-3xl font-bold text-purple-600 dark:text-purple-400 mb-2">98%</div>
                    <div className="text-gray-600 dark:text-gray-300 text-sm font-medium">Exam Pass Rate</div>
                </div>
                <div className="text-center p-6 bg-gradient-to-br from-orange-50 to-red-50 dark:from-orange-900/20 dark:to-red-900/20 rounded-2xl">
                    <div className="text-3xl font-bold text-orange-600 dark:text-orange-400 mb-2">24/7</div>
                    <div className="text-gray-600 dark:text-gray-300 text-sm font-medium">Student Support</div>
                </div>
            </div>
        </section>
    );
}
