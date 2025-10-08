import { ArrowRight, Play, Users, Award } from "lucide-react";

export default function HeroSection() {
    return (
        <section className="relative flex flex-col items-center justify-center text-center px-4 sm:px-6 py-20 sm:py-32 lg:py-40 bg-gradient-to-br from-indigo-600 via-purple-600 to-indigo-800 text-white overflow-hidden min-h-screen">

            {/* Animated background elements */}
            <div className="absolute -top-20 -left-20 w-80 h-80 bg-white/5 rounded-full animate-pulse"></div>
            <div className="absolute -bottom-32 -right-16 w-96 h-96 bg-white/5 rounded-full animate-pulse delay-1000"></div>
            <div className="absolute top-1/2 left-1/4 w-64 h-64 bg-white/3 rounded-full animate-pulse delay-500"></div>

            {/* Floating icons */}
            <div className="absolute top-20 left-10 animate-bounce delay-300">
                <div className="bg-white/10 p-3 rounded-full backdrop-blur-sm">
                    <Users className="h-6 w-6" />
                </div>
            </div>
            <div className="absolute top-32 right-16 animate-bounce delay-700">
                <div className="bg-white/10 p-3 rounded-full backdrop-blur-sm">
                    <Award className="h-6 w-6" />
                </div>
            </div>
            <div className="absolute bottom-40 left-20 animate-bounce delay-1000">
                <div className="bg-white/10 p-3 rounded-full backdrop-blur-sm">
                    <Play className="h-6 w-6" />
                </div>
            </div>

            <div className="relative z-10 max-w-5xl mx-auto">
                {/* Badge */}
                <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-4 py-2 mb-8 animate-fade-in">
                    <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                    <span className="text-sm font-medium">Now accepting new students</span>
                </div>

                <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold mb-6 drop-shadow-lg animate-slide-up">
                    Welcome to{" "}
                    <span className="bg-gradient-to-r from-yellow-300 to-orange-300 bg-clip-text text-transparent">
                        Sunsoid Language Academy
                    </span>
                </h1>

                <p className="text-base sm:text-lg md:text-xl lg:text-2xl max-w-4xl mb-12 text-white/90 drop-shadow-md leading-relaxed animate-slide-up delay-200">
                    Master Japanese and international languages with expert guidance.
                    <br className="hidden sm:block" />
                    Prepare for exams, achieve your visa goals, and unlock new opportunities.
                </p>

                {/* Stats */}
                <div className="flex flex-wrap justify-center gap-6 sm:gap-8 mb-12 animate-slide-up delay-300">
                    <div className="text-center">
                        <div className="text-2xl sm:text-3xl font-bold">10K+</div>
                        <div className="text-sm text-white/80">Students</div>
                    </div>
                    <div className="text-center">
                        <div className="text-2xl sm:text-3xl font-bold">95%</div>
                        <div className="text-sm text-white/80">Pass Rate</div>
                    </div>
                    <div className="text-center">
                        <div className="text-2xl sm:text-3xl font-bold">50+</div>
                        <div className="text-sm text-white/80">Courses</div>
                    </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 justify-center items-center animate-slide-up delay-500">
                    <a
                        href="/courses"
                        className="group inline-flex items-center gap-3 px-8 py-4 bg-white text-indigo-700 font-bold rounded-full shadow-lg transform transition-all duration-300 hover:scale-105 hover:shadow-2xl"
                    >
                        Explore Courses
                        <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform duration-300" />
                    </a>
                    <a
                        href="/contact"
                        className="group inline-flex items-center gap-3 px-8 py-4 rounded-full border-2 border-white text-white font-bold hover:bg-white hover:text-indigo-700 transition-all duration-300 backdrop-blur-sm"
                    >
                        Contact Us
                        <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform duration-300" />
                    </a>
                </div>

                {/* Video preview hint */}
                <div className="mt-12 animate-slide-up delay-700">
                    <button className="group inline-flex items-center gap-3 text-white/80 hover:text-white transition-colors duration-300">
                        <div className="bg-white/10 p-3 rounded-full group-hover:bg-white/20 transition-colors duration-300">
                            <Play className="h-6 w-6" />
                        </div>
                        <span className="text-sm font-medium">Watch our success stories</span>
                    </button>
                </div>
            </div>

            {/* Bottom gradient fade */}
            <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-white/10 to-transparent"></div>
        </section>
    );
}
