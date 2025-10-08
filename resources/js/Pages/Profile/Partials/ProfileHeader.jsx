import { Camera, MapPin, Calendar, Award, BookOpen, Clock, Target } from "lucide-react";
import { useState } from "react";

export default function ProfileHeader({ user, stats }) {
    const [isEditing, setIsEditing] = useState(false);

    return (
        <div className="relative bg-gradient-to-br from-indigo-600 via-purple-600 to-indigo-800 rounded-3xl p-8 text-white overflow-hidden shadow-2xl">
            {/* Background decorative elements */}
            <div className="absolute -top-16 -right-16 w-64 h-64 bg-white/10 rounded-full blur-3xl animate-pulse"></div>
            <div className="absolute -bottom-20 -left-16 w-80 h-80 bg-white/5 rounded-full blur-3xl animate-pulse delay-1000"></div>

            <div className="relative z-10 flex flex-col md:flex-row items-center md:items-start gap-6">
                {/* Avatar Section */}
                <div className="relative group">
                    <div className="w-32 h-32 bg-gradient-to-br from-white/20 to-white/10 rounded-full flex items-center justify-center border-4 border-white/30 shadow-2xl">
                        <span className="text-4xl font-bold text-white">
                            {user.name.split(' ').map(n => n[0]).join('').toUpperCase()}
                        </span>
                    </div>
                    <button className="absolute bottom-0 right-0 bg-white/20 backdrop-blur-sm p-2 rounded-full border-2 border-white/30 hover:bg-white/30 transition-all duration-300 group-hover:scale-110">
                        <Camera className="h-4 w-4 text-white" />
                    </button>
                </div>

                {/* User Info */}
                <div className="flex-1 text-center md:text-left">
                    <h1 className="text-3xl md:text-4xl font-bold mb-2">{user.name}</h1>
                    <p className="text-indigo-100 text-lg mb-4">{user.email}</p>

                    {/* User Stats */}
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                        <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-4 text-center">
                            <BookOpen className="h-6 w-6 mx-auto mb-2 text-yellow-300" />
                            <div className="text-2xl font-bold">{stats.coursesEnrolled || 0}</div>
                            <div className="text-sm text-indigo-100">Courses</div>
                        </div>
                        <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-4 text-center">
                            <Award className="h-6 w-6 mx-auto mb-2 text-green-300" />
                            <div className="text-2xl font-bold">{stats.certificatesEarned || 0}</div>
                            <div className="text-sm text-indigo-100">Certificates</div>
                        </div>
                        <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-4 text-center">
                            <Clock className="h-6 w-6 mx-auto mb-2 text-blue-300" />
                            <div className="text-2xl font-bold">{stats.hoursLearned || 0}h</div>
                            <div className="text-sm text-indigo-100">Hours Learned</div>
                        </div>
                        <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-4 text-center">
                            <Target className="h-6 w-6 mx-auto mb-2 text-purple-300" />
                            <div className="text-2xl font-bold">{stats.streakDays || 0}</div>
                            <div className="text-sm text-indigo-100">Day Streak</div>
                        </div>
                    </div>

                    {/* Member Since */}
                    <div className="flex items-center justify-center md:justify-start gap-2 text-indigo-100">
                        <Calendar className="h-4 w-4" />
                        <span>Member since {new Date(user.created_at).toLocaleDateString()}</span>
                    </div>
                </div>
            </div>

            {/* Welcome Message */}
            <div className="relative z-10 mt-8 text-center">
                <h2 className="text-2xl md:text-3xl font-bold mb-2">
                    Welcome back, {user.name.split(' ')[0]}! 👋
                </h2>
                <p className="text-indigo-100 text-lg">
                    Ready to continue your Japanese learning journey?
                </p>
            </div>
        </div>
    );
}
