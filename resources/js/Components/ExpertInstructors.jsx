import { Award, Users, BookOpen, Star, MapPin, Clock } from "lucide-react";

export default function ExpertInstructors() {
    const instructors = [
        {
            name: "Yuki Tanaka",
            title: "Master Instructor & JLPT Specialist",
            avatar: "/images/instructors/yuki.jpg",
            credentials: ["PhD in Japanese Linguistics", "JLPT N1 Certified", "15+ years teaching"],
            specializations: ["JLPT N1-N2", "Business Japanese", "Academic Writing"],
            students: "2,500+",
            rating: 4.9,
            reviews: 450,
            experience: "15 years",
            languages: ["Japanese", "English", "Mandarin"],
            bio: "Dr. Tanaka is our lead JLPT specialist with a proven track record of helping students achieve N1 certification. Her unique teaching methodology combines traditional techniques with modern technology.",
            achievements: [
                "95% N1 pass rate",
                "Published 3 textbooks",
                "Former university professor"
            ]
        },
        {
            name: "Kenji Sato",
            title: "Business Japanese & Visa Expert",
            avatar: "/images/instructors/kenji.jpg",
            credentials: ["MBA Tokyo University", "Business Japanese Certified", "10+ years corporate"],
            specializations: ["Business Communication", "Visa Preparation", "Interview Skills"],
            students: "1,800+",
            rating: 4.8,
            reviews: 320,
            experience: "12 years",
            languages: ["Japanese", "English"],
            bio: "Kenji brings real-world business experience from top Japanese corporations. He specializes in preparing students for professional environments and visa interviews.",
            achievements: [
                "500+ visa approvals",
                "Corporate training specialist",
                "Business communication expert"
            ]
        },
        {
            name: "Aiko Yamamoto",
            title: "Conversation & Cultural Specialist",
            avatar: "/images/instructors/aiko.jpg",
            credentials: ["MA Applied Linguistics", "Native Speaker", "Cultural Ambassador"],
            specializations: ["Conversational Japanese", "Cultural Understanding", "Pronunciation"],
            students: "3,200+",
            rating: 4.9,
            reviews: 680,
            experience: "18 years",
            languages: ["Japanese", "English", "French"],
            bio: "Aiko's passion is helping students not just learn the language, but truly understand Japanese culture. Her engaging teaching style makes learning enjoyable and effective.",
            achievements: [
                "Cultural exchange program director",
                "Pronunciation specialist",
                "Student favorite award"
            ]
        }
    ];

    return (
        <section className="py-20 px-6 max-w-7xl mx-auto">
            {/* Header */}
            <div className="text-center mb-16">
                <div className="inline-flex items-center gap-2 bg-gradient-to-r from-blue-100 to-indigo-100 dark:from-blue-900/30 dark:to-indigo-900/30 rounded-full px-6 py-3 mb-6">
                    <Users className="w-4 h-4 text-blue-600" />
                    <span className="text-sm font-semibold text-blue-700 dark:text-blue-300">Expert Instructors</span>
                </div>
                <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-6">
                    Learn from <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">Industry Experts</span>
                </h2>
                <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto leading-relaxed">
                    Our certified instructors bring decades of experience and proven teaching methodologies to help you achieve your language goals faster.
                </p>
            </div>

            {/* Instructors Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
                {instructors.map((instructor, idx) => (
                    <div
                        key={idx}
                        className="group relative bg-white dark:bg-gray-800/50 backdrop-blur-sm rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 border border-gray-100 dark:border-gray-700 hover:border-blue-200 dark:hover:border-blue-600 overflow-hidden"
                    >
                        {/* Instructor Image */}
                        <div className="relative">
                            <img
                                src={instructor.avatar}
                                alt={instructor.name}
                                className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-500"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>

                            {/* Rating Badge */}
                            <div className="absolute top-4 right-4 bg-white/90 dark:bg-gray-800/90 backdrop-blur-sm rounded-full px-3 py-1 flex items-center gap-1">
                                <Star className="w-4 h-4 text-yellow-500 fill-current" />
                                <span className="text-sm font-bold text-gray-900 dark:text-white">
                                    {instructor.rating}
                                </span>
                                <span className="text-xs text-gray-600 dark:text-gray-300">
                                    ({instructor.reviews})
                                </span>
                            </div>
                        </div>

                        {/* Content */}
                        <div className="p-6">
                            {/* Basic Info */}
                            <div className="mb-6">
                                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-1">
                                    {instructor.name}
                                </h3>
                                <p className="text-blue-600 dark:text-blue-400 font-semibold mb-3">
                                    {instructor.title}
                                </p>

                                {/* Credentials */}
                                <div className="flex flex-wrap gap-2 mb-4">
                                    {instructor.credentials.map((credential, credIdx) => (
                                        <span
                                            key={credIdx}
                                            className="inline-flex items-center gap-1 bg-blue-50 dark:bg-blue-900/20 text-blue-700 dark:text-blue-300 text-xs px-2 py-1 rounded-full"
                                        >
                                            <Award className="w-3 h-3" />
                                            {credential}
                                        </span>
                                    ))}
                                </div>
                            </div>

                            {/* Bio */}
                            <p className="text-gray-600 dark:text-gray-300 text-sm leading-relaxed mb-6">
                                {instructor.bio}
                            </p>

                            {/* Specializations */}
                            <div className="mb-6">
                                <h4 className="font-semibold text-gray-900 dark:text-white mb-3">
                                    Specializations
                                </h4>
                                <div className="flex flex-wrap gap-2">
                                    {instructor.specializations.map((spec, specIdx) => (
                                        <span
                                            key={specIdx}
                                            className="bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 text-xs px-3 py-1 rounded-full"
                                        >
                                            {spec}
                                        </span>
                                    ))}
                                </div>
                            </div>

                            {/* Stats */}
                            <div className="grid grid-cols-2 gap-4 mb-6">
                                <div className="text-center p-3 bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/20 rounded-xl">
                                    <div className="text-lg font-bold text-blue-600 dark:text-blue-400">
                                        {instructor.students}
                                    </div>
                                    <div className="text-xs text-gray-600 dark:text-gray-300">
                                        Students Taught
                                    </div>
                                </div>
                                <div className="text-center p-3 bg-gradient-to-br from-green-50 to-emerald-50 dark:from-green-900/20 dark:to-emerald-900/20 rounded-xl">
                                    <div className="text-lg font-bold text-green-600 dark:text-green-400">
                                        {instructor.experience}
                                    </div>
                                    <div className="text-xs text-gray-600 dark:text-gray-300">
                                        Experience
                                    </div>
                                </div>
                            </div>

                            {/* Achievements */}
                            <div className="mb-6">
                                <h4 className="font-semibold text-gray-900 dark:text-white mb-3">
                                    Key Achievements
                                </h4>
                                <ul className="space-y-1">
                                    {instructor.achievements.map((achievement, achIdx) => (
                                        <li key={achIdx} className="flex items-start gap-2">
                                            <div className="w-1.5 h-1.5 bg-blue-500 rounded-full mt-2 flex-shrink-0"></div>
                                            <span className="text-gray-600 dark:text-gray-300 text-sm">
                                                {achievement}
                                            </span>
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            {/* Languages */}
                            <div className="flex flex-wrap gap-2">
                                {instructor.languages.map((lang, langIdx) => (
                                    <span
                                        key={langIdx}
                                        className="bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 text-xs px-2 py-1 rounded"
                                    >
                                        {lang}
                                    </span>
                                ))}
                            </div>
                        </div>

                        {/* Decorative element */}
                        <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-blue-100/40 to-indigo-100/40 dark:from-blue-900/20 dark:to-indigo-900/20 rounded-full -z-10 group-hover:scale-110 transition-transform duration-500"></div>
                    </div>
                ))}
            </div>

            {/* Bottom Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
                <div className="text-center p-6 bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/20 rounded-2xl">
                    <div className="text-3xl font-bold text-blue-600 dark:text-blue-400 mb-2">50+</div>
                    <div className="text-gray-600 dark:text-gray-300 text-sm font-medium">Expert Instructors</div>
                </div>
                <div className="text-center p-6 bg-gradient-to-br from-green-50 to-emerald-50 dark:from-green-900/20 dark:to-emerald-900/20 rounded-2xl">
                    <div className="text-3xl font-bold text-green-600 dark:text-green-400 mb-2">4.9★</div>
                    <div className="text-gray-600 dark:text-gray-300 text-sm font-medium">Average Rating</div>
                </div>
                <div className="text-center p-6 bg-gradient-to-br from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20 rounded-2xl">
                    <div className="text-3xl font-bold text-purple-600 dark:text-purple-400 mb-2">15+</div>
                    <div className="text-gray-600 dark:text-gray-300 text-sm font-medium">Years Experience</div>
                </div>
                <div className="text-center p-6 bg-gradient-to-br from-orange-50 to-red-50 dark:from-orange-900/20 dark:to-red-900/20 rounded-2xl">
                    <div className="text-3xl font-bold text-orange-600 dark:text-orange-400 mb-2">24/7</div>
                    <div className="text-gray-600 dark:text-gray-300 text-sm font-medium">Available</div>
                </div>
            </div>
        </section>
    );
}
