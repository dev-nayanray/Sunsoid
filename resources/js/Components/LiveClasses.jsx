import { Calendar, Clock, Users, Play, Video } from "lucide-react";

export default function LiveClasses() {
    const upcomingClasses = [
        {
            title: "Business Japanese: Email Writing Workshop",
            instructor: "Kenji Sato",
            date: "Today",
            time: "2:00 PM - 3:30 PM JST",
            duration: "90 min",
            attendees: 24,
            maxAttendees: 30,
            level: "Intermediate",
            type: "Workshop",
            description: "Master professional email writing in Japanese with real business scenarios and templates."
        },
        {
            title: "JLPT N2 Grammar Intensive",
            instructor: "Yuki Tanaka",
            date: "Tomorrow",
            time: "7:00 PM - 8:30 PM JST",
            duration: "90 min",
            attendees: 18,
            maxAttendees: 25,
            level: "Advanced",
            type: "Grammar",
            description: "Focus on complex grammar patterns essential for N2 success with practice exercises."
        },
        {
            title: "Conversation Club: Daily Life Topics",
            instructor: "Aiko Yamamoto",
            date: "Friday",
            time: "6:00 PM - 7:00 PM JST",
            duration: "60 min",
            attendees: 12,
            maxAttendees: 20,
            level: "All Levels",
            type: "Conversation",
            description: "Practice natural Japanese conversation about everyday topics in a relaxed setting."
        },
        {
            title: "Kanji Masterclass: Advanced Characters",
            instructor: "Yuki Tanaka",
            date: "Saturday",
            time: "10:00 AM - 11:30 AM JST",
            duration: "90 min",
            attendees: 15,
            maxAttendees: 20,
            level: "Advanced",
            type: "Kanji",
            description: "Learn to read and write 50 advanced kanji with mnemonics and practical usage examples."
        }
    ];

    const getLevelColor = (level) => {
        switch (level) {
            case 'Beginner': return 'from-green-100 to-emerald-100 dark:from-green-900/20 dark:to-emerald-900/20 text-green-700 dark:text-green-300';
            case 'Intermediate': return 'from-blue-100 to-indigo-100 dark:from-blue-900/20 dark:to-indigo-900/20 text-blue-700 dark:text-blue-300';
            case 'Advanced': return 'from-purple-100 to-pink-100 dark:from-purple-900/20 dark:to-pink-900/20 text-purple-700 dark:text-purple-300';
            default: return 'from-gray-100 to-gray-200 dark:from-gray-700 dark:to-gray-600 text-gray-700 dark:text-gray-300';
        }
    };

    const getTypeColor = (type) => {
        switch (type) {
            case 'Workshop': return 'bg-amber-100 dark:bg-amber-900/20 text-amber-700 dark:text-amber-300';
            case 'Grammar': return 'bg-blue-100 dark:bg-blue-900/20 text-blue-700 dark:text-blue-300';
            case 'Conversation': return 'bg-green-100 dark:bg-green-900/20 text-green-700 dark:text-green-300';
            case 'Kanji': return 'bg-purple-100 dark:bg-purple-900/20 text-purple-700 dark:text-purple-300';
            default: return 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300';
        }
    };

    return (
        <section className="py-20 px-6 max-w-7xl mx-auto">
            {/* Header */}
            <div className="text-center mb-16">
                <div className="inline-flex items-center gap-2 bg-gradient-to-r from-red-100 to-pink-100 dark:from-red-900/30 dark:to-pink-900/30 rounded-full px-6 py-3 mb-6">
                    <Video className="w-4 h-4 text-red-600" />
                    <span className="text-sm font-semibold text-red-700 dark:text-red-300">Live Classes</span>
                </div>
                <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-6">
                    Join Our <span className="bg-gradient-to-r from-red-600 to-pink-600 bg-clip-text text-transparent">Live Sessions</span>
                </h2>
                <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto leading-relaxed">
                    Participate in interactive live classes with expert instructors. Practice real conversations, get instant feedback, and accelerate your learning.
                </p>
            </div>

            {/* Live Classes Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
                {upcomingClasses.map((session, idx) => (
                    <div
                        key={idx}
                        className="group relative bg-white dark:bg-gray-800/50 backdrop-blur-sm rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 border border-gray-100 dark:border-gray-700 hover:border-red-200 dark:hover:border-red-600 overflow-hidden"
                    >
                        {/* Status Badge */}
                        <div className="absolute top-4 right-4 z-10">
                            <div className="bg-gradient-to-r from-red-500 to-pink-500 text-white px-3 py-1 rounded-full text-xs font-bold shadow-lg">
                                {session.date === 'Today' ? '🔴 LIVE NOW' : 'Upcoming'}
                            </div>
                        </div>

                        {/* Content */}
                        <div className="p-6">
                            {/* Title and Type */}
                            <div className="mb-4">
                                <div className="flex items-start justify-between mb-2">
                                    <h3 className="text-xl font-bold text-gray-900 dark:text-white group-hover:text-red-600 transition-colors duration-300">
                                        {session.title}
                                    </h3>
                                </div>
                                <div className="flex items-center gap-2">
                                    <span className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-semibold ${getTypeColor(session.type)}`}>
                                        {session.type}
                                    </span>
                                    <span className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-semibold ${getLevelColor(session.level)}`}>
                                        {session.level}
                                    </span>
                                </div>
                            </div>

                            {/* Instructor */}
                            <div className="flex items-center gap-3 mb-4">
                                <div className="w-10 h-10 bg-gradient-to-r from-red-100 to-pink-100 dark:from-red-900/20 dark:to-pink-900/20 rounded-full flex items-center justify-center">
                                    <Users className="w-5 h-5 text-red-600 dark:text-red-400" />
                                </div>
                                <div>
                                    <p className="font-semibold text-gray-900 dark:text-white">
                                        {session.instructor}
                                    </p>
                                    <p className="text-sm text-gray-600 dark:text-gray-300">
                                        Expert Instructor
                                    </p>
                                </div>
                            </div>

                            {/* Schedule */}
                            <div className="space-y-3 mb-6">
                                <div className="flex items-center gap-3">
                                    <Calendar className="w-4 h-4 text-gray-500" />
                                    <span className="text-gray-700 dark:text-gray-300 font-medium">
                                        {session.date}
                                    </span>
                                </div>
                                <div className="flex items-center gap-3">
                                    <Clock className="w-4 h-4 text-gray-500" />
                                    <span className="text-gray-700 dark:text-gray-300">
                                        {session.time} ({session.duration})
                                    </span>
                                </div>
                                <div className="flex items-center gap-3">
                                    <Users className="w-4 h-4 text-gray-500" />
                                    <span className="text-gray-700 dark:text-gray-300">
                                        {session.attendees}/{session.maxAttendees} students
                                    </span>
                                </div>
                            </div>

                            {/* Description */}
                            <p className="text-gray-600 dark:text-gray-300 text-sm leading-relaxed mb-6">
                                {session.description}
                            </p>

                            {/* Progress Bar */}
                            <div className="mb-6">
                                <div className="flex justify-between items-center mb-2">
                                    <span className="text-sm text-gray-600 dark:text-gray-300">Spots Available</span>
                                    <span className="text-sm font-semibold text-gray-900 dark:text-white">
                                        {session.maxAttendees - session.attendees} left
                                    </span>
                                </div>
                                <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                                    <div
                                        className="bg-gradient-to-r from-red-500 to-pink-500 h-2 rounded-full transition-all duration-300"
                                        style={{ width: `${(session.attendees / session.maxAttendees) * 100}%` }}
                                    ></div>
                                </div>
                            </div>

                            {/* CTA Buttons */}
                            <div className="flex gap-3">
                                <button className="flex-1 bg-gradient-to-r from-red-600 to-pink-600 text-white font-bold py-3 px-4 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 flex items-center justify-center gap-2">
                                    <Play className="w-4 h-4" />
                                    Join Class
                                </button>
                                <button className="px-4 py-3 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-xl hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors duration-200">
                                    <Calendar className="w-4 h-4" />
                                </button>
                            </div>
                        </div>

                        {/* Background decoration */}
                        <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-red-100/40 to-pink-100/40 dark:from-red-900/20 dark:to-pink-900/20 rounded-full -z-10 group-hover:scale-110 transition-transform duration-500"></div>
                    </div>
                ))}
            </div>

            {/* Bottom CTA */}
            <div className="text-center">
                <div className="bg-gradient-to-r from-red-600 to-pink-600 rounded-3xl p-12 text-white relative overflow-hidden shadow-2xl">
                    <div className="absolute -top-16 -left-16 w-48 h-48 bg-white/10 rounded-full animate-pulse"></div>
                    <div className="absolute -bottom-16 -right-16 w-64 h-64 bg-white/5 rounded-full animate-pulse"></div>

                    <h3 className="text-3xl font-bold mb-4">Never Miss a Live Class</h3>
                    <p className="text-xl text-red-100 mb-8 max-w-2xl mx-auto">
                        Get notified about upcoming sessions and never miss an opportunity to practice with native speakers.
                    </p>

                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <a
                            href="/schedule"
                            className="inline-flex items-center gap-3 px-8 py-4 bg-white text-red-700 font-bold rounded-full shadow-lg transform transition hover:scale-105 hover:shadow-xl"
                        >
                            View Full Schedule
                            <Calendar className="w-5 h-5" />
                        </a>
                        <a
                            href="/notifications"
                            className="inline-flex items-center gap-3 px-8 py-4 rounded-full border-2 border-white text-white font-bold hover:bg-white hover:text-red-700 transition-all duration-300 backdrop-blur-sm"
                        >
                            Get Notifications
                        </a>
                    </div>
                </div>
            </div>

            {/* Stats */}
            <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
                <div className="text-center p-6 bg-gradient-to-br from-red-50 to-pink-50 dark:from-red-900/20 dark:to-pink-900/20 rounded-2xl">
                    <div className="text-3xl font-bold text-red-600 dark:text-red-400 mb-2">50+</div>
                    <div className="text-gray-600 dark:text-gray-300 text-sm font-medium">Live Classes/Week</div>
                </div>
                <div className="text-center p-6 bg-gradient-to-br from-green-50 to-emerald-50 dark:from-green-900/20 dark:to-emerald-900/20 rounded-2xl">
                    <div className="text-3xl font-bold text-green-600 dark:text-green-400 mb-2">24/7</div>
                    <div className="text-gray-600 dark:text-gray-300 text-sm font-medium">Available</div>
                </div>
                <div className="text-center p-6 bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/20 rounded-2xl">
                    <div className="text-3xl font-bold text-blue-600 dark:text-blue-400 mb-2">15</div>
                    <div className="text-gray-600 dark:text-gray-300 text-sm font-medium">Expert Instructors</div>
                </div>
                <div className="text-center p-6 bg-gradient-to-br from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20 rounded-2xl">
                    <div className="text-3xl font-bold text-purple-600 dark:text-purple-400 mb-2">1,000+</div>
                    <div className="text-gray-600 dark:text-gray-300 text-sm font-medium">Active Students</div>
                </div>
            </div>
        </section>
    );
}
