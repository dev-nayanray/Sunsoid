import { CheckCircle, Circle, ArrowRight, Clock, Target, Trophy } from "lucide-react";

export default function LearningPath() {
    const path = [
        {
            stage: "Foundation",
            level: "Beginner",
            duration: "1-2 months",
            jlpt: "N5",
            description: "Master basic Japanese including hiragana, katakana, and essential vocabulary for daily conversations.",
            skills: ["Basic greetings", "Numbers & time", "Simple conversations", "Reading hiragana/katakana"],
            color: "from-green-500 to-emerald-600",
            bgColor: "from-green-50 to-emerald-50 dark:from-green-900/20 dark:to-emerald-900/20",
            completed: true
        },
        {
            stage: "Elementary",
            level: "Elementary",
            duration: "2-3 months",
            jlpt: "N4",
            description: "Build upon basics with more complex grammar, kanji introduction, and practical communication skills.",
            skills: ["Basic kanji (100+)", "Past/present tenses", "Shopping & directions", "Simple writing"],
            color: "from-blue-500 to-indigo-600",
            bgColor: "from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/20",
            completed: true
        },
        {
            stage: "Intermediate",
            level: "Intermediate",
            duration: "3-4 months",
            jlpt: "N3",
            description: "Develop conversational fluency, understand natural speech, and handle everyday situations confidently.",
            skills: ["Natural conversations", "Intermediate kanji (300+)", "Email & letters", "News & media"],
            color: "from-purple-500 to-pink-600",
            bgColor: "from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20",
            completed: false
        },
        {
            stage: "Advanced",
            level: "Advanced",
            duration: "4-6 months",
            jlpt: "N2",
            description: "Master complex language structures, business communication, and prepare for professional environments.",
            skills: ["Business Japanese", "Complex grammar", "Professional writing", "Academic texts"],
            color: "from-amber-500 to-orange-600",
            bgColor: "from-amber-50 to-orange-50 dark:from-amber-900/20 dark:to-orange-900/20",
            completed: false
        },
        {
            stage: "Expert",
            level: "Expert",
            duration: "6-8 months",
            jlpt: "N1",
            description: "Achieve native-like proficiency with advanced literature, professional presentations, and cultural nuance.",
            skills: ["Native-level fluency", "Advanced literature", "Professional presentations", "Cultural expertise"],
            color: "from-red-500 to-rose-600",
            bgColor: "from-red-50 to-rose-50 dark:from-red-900/20 dark:to-rose-900/20",
            completed: false
        }
    ];

    return (
        <section className="py-20 px-6 max-w-7xl mx-auto">
            {/* Header */}
            <div className="text-center mb-16">
                <div className="inline-flex items-center gap-2 bg-gradient-to-r from-indigo-100 to-purple-100 dark:from-indigo-900/30 dark:to-purple-900/30 rounded-full px-6 py-3 mb-6">
                    <Target className="w-4 h-4 text-indigo-600" />
                    <span className="text-sm font-semibold text-indigo-700 dark:text-indigo-300">Learning Path</span>
                </div>
                <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-6">
                    Your <span className="bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">Journey</span> to Mastery
                </h2>
                <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto leading-relaxed">
                    Follow our proven 5-stage learning path designed by experts to take you from complete beginner to fluent Japanese speaker.
                </p>
            </div>

            {/* Learning Path */}
            <div className="relative">
                {/* Connection Line */}
                <div className="hidden lg:block absolute top-24 left-1/2 transform -translate-x-1/2 w-full max-w-4xl">
                    <div className="relative h-0.5 bg-gradient-to-r from-green-200 via-blue-200 via-purple-200 via-amber-200 to-red-200 dark:from-green-800 dark:via-blue-800 dark:via-purple-800 dark:via-amber-800 dark:to-red-800">
                        <div className="absolute inset-0 bg-gradient-to-r from-green-400 via-blue-400 via-purple-400 via-amber-400 to-red-400 opacity-60"></div>
                    </div>
                </div>

                {/* Path Stages */}
                <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
                    {path.map((stage, idx) => (
                        <div key={idx} className="relative">
                            {/* Stage Card */}
                            <div className={`relative bg-white dark:bg-gray-800/50 backdrop-blur-sm rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 border border-gray-100 dark:border-gray-700 hover:border-indigo-200 dark:hover:border-indigo-600 ${
                                stage.completed ? 'ring-2 ring-green-500/20' : ''
                            }`}>
                                {/* Stage Number */}
                                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                                    <div className={`w-12 h-12 bg-gradient-to-r ${stage.color} text-white rounded-full flex items-center justify-center font-bold shadow-lg ${
                                        stage.completed ? '' : 'opacity-60'
                                    }`}>
                                        {stage.completed ? (
                                            <CheckCircle className="w-6 h-6" />
                                        ) : (
                                            <Circle className="w-6 h-6" />
                                        )}
                                    </div>
                                </div>

                                {/* Content */}
                                <div className="p-6 pt-8">
                                    {/* Header */}
                                    <div className="text-center mb-6">
                                        <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
                                            {stage.stage}
                                        </h3>
                                        <div className="inline-flex items-center gap-2 bg-gradient-to-r from-indigo-100 to-purple-100 dark:from-indigo-900/20 dark:to-purple-900/20 rounded-full px-3 py-1">
                                            <span className="text-sm font-semibold text-indigo-700 dark:text-indigo-300">
                                                {stage.level}
                                            </span>
                                        </div>
                                    </div>

                                    {/* JLPT Level */}
                                    <div className="text-center mb-4">
                                        <div className={`inline-flex items-center gap-2 bg-gradient-to-r ${stage.color} text-white px-4 py-2 rounded-full text-sm font-bold`}>
                                            <Trophy className="w-4 h-4" />
                                            JLPT {stage.jlpt}
                                        </div>
                                    </div>

                                    {/* Duration */}
                                    <div className="flex items-center justify-center gap-2 mb-4">
                                        <Clock className="w-4 h-4 text-gray-500" />
                                        <span className="text-sm text-gray-600 dark:text-gray-300">
                                            {stage.duration}
                                        </span>
                                    </div>

                                    {/* Description */}
                                    <p className="text-gray-600 dark:text-gray-300 text-sm text-center mb-6 leading-relaxed">
                                        {stage.description}
                                    </p>

                                    {/* Skills */}
                                    <div>
                                        <h4 className="font-semibold text-gray-900 dark:text-white mb-3 text-center">
                                            Key Skills
                                        </h4>
                                        <ul className="space-y-2">
                                            {stage.skills.map((skill, skillIdx) => (
                                                <li key={skillIdx} className="flex items-start gap-2">
                                                    <div className={`w-1.5 h-1.5 rounded-full mt-2 flex-shrink-0 ${
                                                        stage.completed ? 'bg-green-500' : 'bg-gray-400'
                                                    }`}></div>
                                                    <span className="text-gray-600 dark:text-gray-300 text-sm">
                                                        {skill}
                                                    </span>
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                </div>

                                {/* Background decoration */}
                                <div className={`absolute top-0 right-0 w-16 h-16 bg-gradient-to-br ${stage.bgColor} rounded-full -z-10 opacity-50`}></div>
                            </div>

                            {/* Arrow (except for last item) */}
                            {idx < path.length - 1 && (
                                <div className="hidden lg:flex absolute top-24 -right-4 transform -translate-y-1/2 z-10">
                                    <ArrowRight className="w-8 h-8 text-gray-400" />
                                </div>
                            )}
                        </div>
                    ))}
                </div>
            </div>

            {/* Bottom CTA */}
            <div className="mt-16 text-center">
                <div className="bg-gradient-to-r from-indigo-600 to-purple-600 rounded-3xl p-12 text-white relative overflow-hidden shadow-2xl">
                    <div className="absolute -top-16 -left-16 w-48 h-48 bg-white/10 rounded-full animate-pulse"></div>
                    <div className="absolute -bottom-16 -right-16 w-64 h-64 bg-white/5 rounded-full animate-pulse"></div>

                    <h3 className="text-3xl font-bold mb-4">Start Your Learning Journey Today</h3>
                    <p className="text-xl text-indigo-100 mb-8 max-w-2xl mx-auto">
                        Join thousands of successful students who have followed our proven path to Japanese mastery.
                    </p>

                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <a
                            href="/courses"
                            className="inline-flex items-center gap-3 px-8 py-4 bg-white text-indigo-700 font-bold rounded-full shadow-lg transform transition hover:scale-105 hover:shadow-xl"
                        >
                            View Courses
                            <ArrowRight className="w-5 h-5" />
                        </a>
                        <a
                            href="/assessment"
                            className="inline-flex items-center gap-3 px-8 py-4 rounded-full border-2 border-white text-white font-bold hover:bg-white hover:text-indigo-700 transition-all duration-300 backdrop-blur-sm"
                        >
                            Take Assessment
                        </a>
                    </div>
                </div>
            </div>

            {/* Progress Stats */}
            <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
                <div className="text-center p-6 bg-gradient-to-br from-green-50 to-emerald-50 dark:from-green-900/20 dark:to-emerald-900/20 rounded-2xl">
                    <div className="text-3xl font-bold text-green-600 dark:text-green-400 mb-2">95%</div>
                    <div className="text-gray-600 dark:text-gray-300 text-sm font-medium">Completion Rate</div>
                </div>
                <div className="text-center p-6 bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/20 rounded-2xl">
                    <div className="text-3xl font-bold text-blue-600 dark:text-blue-400 mb-2">6-8</div>
                    <div className="text-gray-600 dark:text-gray-300 text-sm font-medium">Months to N1</div>
                </div>
                <div className="text-center p-6 bg-gradient-to-br from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20 rounded-2xl">
                    <div className="text-3xl font-bold text-purple-600 dark:text-purple-400 mb-2">500+</div>
                    <div className="text-gray-600 dark:text-gray-300 text-sm font-medium">Kanji Taught</div>
                </div>
                <div className="text-center p-6 bg-gradient-to-br from-orange-50 to-red-50 dark:from-orange-900/20 dark:to-red-900/20 rounded-2xl">
                    <div className="text-3xl font-bold text-orange-600 dark:text-orange-400 mb-2">24/7</div>
                    <div className="text-gray-600 dark:text-gray-300 text-sm font-medium">Practice Access</div>
                </div>
            </div>
        </section>
    );
}
