import { Award, Users, Clock, Shield, Star, TrendingUp } from "lucide-react";

export default function WhyChooseUs() {
    const reasons = [
        {
            title: "Proven Results",
            description: "95% of our students achieve their target JLPT scores or visa requirements within the expected timeframe.",
            icon: <TrendingUp className="h-8 w-8 text-emerald-600" />,
            stats: "95% Success Rate",
            color: "from-emerald-50 to-teal-50 dark:from-emerald-900/20 dark:to-teal-900/20"
        },
        {
            title: "Expert Instructors",
            description: "Learn from certified native Japanese speakers with 10+ years of teaching experience and cultural expertise.",
            icon: <Users className="h-8 w-8 text-blue-600" />,
            stats: "50+ Expert Teachers",
            color: "from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/20"
        },
        {
            title: "Flexible Learning",
            description: "24/7 access to course materials with live sessions that fit your schedule, plus lifetime access to recordings.",
            icon: <Clock className="h-8 w-8 text-purple-600" />,
            stats: "24/7 Access",
            color: "from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20"
        },
        {
            title: "Official Recognition",
            description: "Our certifications are recognized by employers and immigration offices worldwide for study and work visas.",
            icon: <Award className="h-8 w-8 text-amber-600" />,
            stats: "Internationally Recognized",
            color: "from-amber-50 to-orange-50 dark:from-amber-900/20 dark:to-orange-900/20"
        },
        {
            title: "Personalized Support",
            description: "Get dedicated student support, regular progress assessments, and personalized study plans tailored to your goals.",
            icon: <Shield className="h-8 w-8 text-indigo-600" />,
            stats: "1-on-1 Support",
            color: "from-indigo-50 to-purple-50 dark:from-indigo-900/20 dark:to-purple-900/20"
        },
        {
            title: "Premium Experience",
            description: "Enjoy cutting-edge learning technology, interactive content, and a supportive community of language learners.",
            icon: <Star className="h-8 w-8 text-rose-600" />,
            stats: "Premium Platform",
            color: "from-rose-50 to-pink-50 dark:from-rose-900/20 dark:to-pink-900/20"
        },
    ];

    return (
        <section className="py-20 px-6 max-w-7xl mx-auto">
            {/* Header */}
            <div className="text-center mb-16">
                <div className="inline-flex items-center gap-2 bg-gradient-to-r from-indigo-100 to-purple-100 dark:from-indigo-900/30 dark:to-purple-900/30 rounded-full px-6 py-3 mb-6">
                    <div className="w-2 h-2 bg-indigo-500 rounded-full animate-pulse"></div>
                    <span className="text-sm font-semibold text-indigo-700 dark:text-indigo-300">Why Choose Sunsoid</span>
                </div>
                <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-6">
                    The <span className="bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">Premium Choice</span> for Language Learning
                </h2>
                <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto leading-relaxed">
                    Join thousands of successful students who have transformed their language skills and achieved their dreams with our proven methodology and expert guidance.
                </p>
            </div>

            {/* Main Content Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
                {reasons.map((reason, idx) => (
                    <div
                        key={idx}
                        className="group relative bg-white dark:bg-gray-800/50 backdrop-blur-sm p-8 rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 border border-gray-100 dark:border-gray-700 hover:border-indigo-200 dark:hover:border-indigo-600"
                    >
                        {/* Background decoration */}
                        <div className={`absolute inset-0 bg-gradient-to-br ${reason.color} rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-10`}></div>

                        {/* Icon */}
                        <div className="mb-6 relative">
                            <div className="bg-white dark:bg-gray-700 p-4 rounded-2xl shadow-lg w-fit group-hover:scale-110 transition-transform duration-300">
                                {reason.icon}
                            </div>
                        </div>

                        {/* Content */}
                        <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3 group-hover:text-indigo-600 transition-colors duration-300">
                            {reason.title}
                        </h3>
                        <p className="text-gray-600 dark:text-gray-300 text-sm leading-relaxed mb-4">
                            {reason.description}
                        </p>

                        {/* Stats badge */}
                        <div className="inline-flex items-center gap-2 bg-gradient-to-r from-indigo-500 to-purple-600 text-white px-4 py-2 rounded-full text-sm font-semibold shadow-lg">
                            {reason.stats}
                        </div>

                        {/* Decorative element */}
                        <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-indigo-100/40 to-purple-100/40 dark:from-indigo-900/20 dark:to-purple-900/20 rounded-full -z-10 group-hover:scale-110 transition-transform duration-500"></div>
                    </div>
                ))}
            </div>

            {/* Bottom CTA */}
            <div className="text-center">
                <div className="bg-gradient-to-r from-indigo-600 to-purple-600 rounded-3xl p-12 text-white relative overflow-hidden shadow-2xl">
                    <div className="absolute -top-16 -left-16 w-48 h-48 bg-white/10 rounded-full animate-pulse"></div>
                    <div className="absolute -bottom-16 -right-16 w-64 h-64 bg-white/5 rounded-full animate-pulse"></div>

                    <h3 className="text-3xl font-bold mb-4">Ready to Transform Your Language Skills?</h3>
                    <p className="text-xl text-indigo-100 mb-8 max-w-2xl mx-auto">
                        Join our community of successful learners and start your journey to language mastery today.
                    </p>

                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <a
                            href="/courses"
                            className="inline-flex items-center gap-3 px-8 py-4 bg-white text-indigo-700 font-bold rounded-full shadow-lg transform transition hover:scale-105 hover:shadow-xl"
                        >
                            Explore Courses
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                            </svg>
                        </a>
                        <a
                            href="/contact"
                            className="inline-flex items-center gap-3 px-8 py-4 rounded-full border-2 border-white text-white font-bold hover:bg-white hover:text-indigo-700 transition-all duration-300 backdrop-blur-sm"
                        >
                            Get Free Consultation
                        </a>
                    </div>
                </div>
            </div>
        </section>
    );
}
