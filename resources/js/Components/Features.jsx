import { Award, Clock, Users, Globe, BookOpen, Trophy } from "lucide-react";

export default function Features() {
    const features = [
        {
            title: "JLPT & Visa Preparation",
            description: "Specialized courses designed to help you pass JLPT exams and meet visa requirements with proven success rates.",
            icon: <Trophy className="h-10 w-10 text-indigo-600" />,
            color: "from-yellow-400 to-orange-500"
        },
        {
            title: "Native Japanese Instructors",
            description: "Learn from certified native Japanese speakers with years of teaching experience and cultural expertise.",
            icon: <Users className="h-10 w-10 text-indigo-600" />,
            color: "from-blue-400 to-indigo-500"
        },
        {
            title: "Flexible Learning Schedule",
            description: "Study at your own pace with 24/7 access to course materials and live sessions that fit your lifestyle.",
            icon: <Clock className="h-10 w-10 text-indigo-600" />,
            color: "from-green-400 to-teal-500"
        },
        {
            title: "Interactive Learning Platform",
            description: "Engage with immersive content, real-time practice sessions, and AI-powered pronunciation feedback.",
            icon: <Globe className="h-10 w-10 text-indigo-600" />,
            color: "from-purple-400 to-pink-500"
        },
        {
            title: "Business Japanese Courses",
            description: "Master professional Japanese for career advancement, including keigo (honorific speech) and business etiquette.",
            icon: <BookOpen className="h-10 w-10 text-indigo-600" />,
            color: "from-red-400 to-pink-500"
        },
        {
            title: "Internationally Recognized",
            description: "Our certifications are recognized by employers and immigration offices worldwide for study and work visas.",
            icon: <Award className="h-10 w-10 text-indigo-600" />,
            color: "from-indigo-400 to-purple-500"
        },
    ];

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, idx) => (
                <div
                    key={idx}
                    className="relative bg-white dark:bg-gray-800 p-8 rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 cursor-pointer group"
                >
                    {/* Icon with gradient background */}
                    <div className="mb-6 relative">
                        <div className={`absolute inset-0 bg-gradient-to-r ${feature.color} rounded-2xl opacity-10 group-hover:opacity-20 transition-opacity duration-300`}></div>
                        <div className="relative bg-white dark:bg-gray-700 p-3 rounded-2xl shadow-lg w-fit">
                            {feature.icon}
                        </div>
                    </div>

                    <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3 group-hover:text-indigo-600 transition-colors duration-300">
                        {feature.title}
                    </h3>
                    <p className="text-gray-600 dark:text-gray-300 text-sm leading-relaxed">
                        {feature.description}
                    </p>

                    {/* Decorative element */}
                    <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-indigo-100/30 to-purple-100/30 dark:from-indigo-900/20 dark:to-purple-900/20 rounded-full -z-10 group-hover:scale-110 transition-transform duration-300"></div>
                </div>
            ))}
        </div>
    );
}
