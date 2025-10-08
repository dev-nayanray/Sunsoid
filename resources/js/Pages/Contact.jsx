import { useForm } from "@inertiajs/react";
import AppLayout from "@/Layouts/AppLayout";
import { Mail, Phone, MapPin, Clock, Send, CheckCircle, MessageCircle, Sparkles } from "lucide-react";
import { useState, useEffect } from "react";

export default function Contact() {
    const { data, setData, post, processing, errors, reset } = useForm({
        name: '',
        email: '',
        subject: '',
        message: ''
    });

    const [submitted, setSubmitted] = useState(false);
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        setIsVisible(true);
    }, []);

    const handleSubmit = (e) => {
        e.preventDefault();
        post('/contact', {
            onSuccess: () => {
                reset();
                setSubmitted(true);
                setTimeout(() => setSubmitted(false), 5000);
            }
        });
    };

    const contactInfo = [
        {
            icon: Mail,
            title: "Email Us",
            details: ["info@sunsoid.com", "support@sunsoid.com"],
            color: "from-blue-500 to-indigo-600"
        },
        {
            icon: Phone,
            title: "Call Us",
            details: ["+1 (555) 123-4567", "+1 (555) 765-4321"],
            color: "from-green-500 to-emerald-600"
        },
        {
            icon: MapPin,
            title: "Visit Us",
            details: ["123 Learning Street", "Education City, EC 12345"],
            color: "from-purple-500 to-pink-600"
        },
        {
            icon: Clock,
            title: "Office Hours",
            details: ["Mon - Fri: 9:00 AM - 6:00 PM", "Sat: 10:00 AM - 4:00 PM"],
            color: "from-orange-500 to-red-600"
        }
    ];

    return (
        <AppLayout>
            <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800">
                {/* Enhanced Hero Section */}
                <div className="relative bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-600 text-white overflow-hidden">
                    {/* Animated Background Elements */}
                    <div className="absolute inset-0">
                        <div className="absolute top-20 left-10 w-72 h-72 bg-white/10 rounded-full blur-3xl animate-pulse"></div>
                        <div className="absolute bottom-20 right-10 w-96 h-96 bg-white/5 rounded-full blur-3xl animate-pulse delay-1000"></div>
                        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gradient-to-r from-white/5 to-transparent rounded-full blur-3xl"></div>
                    </div>

                    {/* Floating Icons */}
                    <div className="absolute inset-0 overflow-hidden">
                        <MessageCircle className="absolute top-20 left-20 h-8 w-8 text-white/20 animate-bounce" style={{ animationDelay: '0s' }} />
                        <Sparkles className="absolute top-40 right-32 h-6 w-6 text-white/30 animate-bounce" style={{ animationDelay: '1s' }} />
                        <Mail className="absolute bottom-32 left-32 h-10 w-10 text-white/20 animate-bounce" style={{ animationDelay: '2s' }} />
                        <Phone className="absolute bottom-20 right-20 h-8 w-8 text-white/25 animate-bounce" style={{ animationDelay: '1.5s' }} />
                    </div>

                    <div className="absolute inset-0 bg-black/20"></div>
                    <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32">
                        <div className={`text-center transform transition-all duration-1000 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
                            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm rounded-full px-6 py-3 mb-8 border border-white/20">
                                <Sparkles className="h-5 w-5 text-yellow-300" />
                                <span className="text-indigo-100 font-medium">We're here to help you succeed</span>
                            </div>

                            <h1 className="text-5xl md:text-7xl font-bold mb-8 bg-gradient-to-r from-white via-indigo-100 to-purple-200 bg-clip-text text-transparent leading-tight">
                                Get In Touch
                            </h1>

                            <p className="text-xl md:text-2xl text-indigo-100 max-w-4xl mx-auto leading-relaxed mb-12">
                                Ready to start your language learning journey? We'd love to hear from you.
                                <span className="block mt-2 font-medium text-white">Contact us today and let's discuss how we can help you achieve your goals.</span>
                            </p>

                            {/* Quick Contact Buttons */}
                            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center max-w-md mx-auto">
                                <a
                                    href="tel:+15551234567"
                                    className="flex items-center gap-3 bg-white/15 backdrop-blur-sm hover:bg-white/25 rounded-2xl px-6 py-4 transition-all duration-300 hover:scale-105 border border-white/20 group"
                                >
                                    <Phone className="h-5 w-5 group-hover:animate-pulse" />
                                    <span className="font-semibold">Call Now</span>
                                </a>
                                <a
                                    href="mailto:info@sunsoid.com"
                                    className="flex items-center gap-3 bg-white/15 backdrop-blur-sm hover:bg-white/25 rounded-2xl px-6 py-4 transition-all duration-300 hover:scale-105 border border-white/20 group"
                                >
                                    <Mail className="h-5 w-5 group-hover:animate-pulse" />
                                    <span className="font-semibold">Email Us</span>
                                </a>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-16 relative z-10">
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">

                        {/* Enhanced Contact Information Cards */}
                        {contactInfo.map((info, index) => {
                            const IconComponent = info.icon;
                            const isEven = index % 2 === 0;

                            return (
                                <div
                                    key={index}
                                    className={`group bg-white dark:bg-gray-800 rounded-3xl shadow-xl p-8 hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-3 hover:scale-105 border border-gray-100 dark:border-gray-700 relative overflow-hidden ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}
                                    style={{ transitionDelay: `${index * 150}ms` }}
                                >
                                    {/* Background Gradient on Hover */}
                                    <div className={`absolute inset-0 bg-gradient-to-br ${info.color} opacity-0 group-hover:opacity-5 transition-opacity duration-500`}></div>

                                    {/* Decorative Elements */}
                                    <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-gray-100/50 to-transparent dark:from-gray-700/30 dark:to-transparent rounded-full transform translate-x-10 -translate-y-10 group-hover:scale-150 transition-transform duration-700"></div>

                                    <div className={`inline-flex p-5 rounded-3xl bg-gradient-to-r ${info.color} mb-8 relative z-10 group-hover:scale-110 transition-all duration-300 shadow-lg`}>
                                        <IconComponent className="h-10 w-10 text-white group-hover:rotate-12 transition-transform duration-300" />
                                    </div>

                                    <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6 relative z-10 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-indigo-600 group-hover:to-purple-600 transition-all duration-300">
                                        {info.title}
                                    </h3>

                                    <div className="space-y-3 relative z-10">
                                        {info.details.map((detail, idx) => (
                                            <div key={idx} className="flex items-start gap-3 group/item">
                                                <div className={`w-2 h-2 rounded-full bg-gradient-to-r ${info.color} mt-2 group-hover/item:scale-125 transition-transform duration-300`}></div>
                                                <p className="text-gray-600 dark:text-gray-300 group-hover/item:text-gray-900 dark:group-hover/item:text-white transition-colors duration-300 leading-relaxed">
                                                    {detail}
                                                </p>
                                            </div>
                                        ))}
                                    </div>

                                    {/* Interactive Action Button */}
                                    <div className="mt-6 relative z-10">
                                        {info.title === "Email Us" && (
                                            <a
                                                href={`mailto:${info.details[0]?.split(' ')[0]}`}
                                                className={`inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r ${info.color} text-white rounded-xl text-sm font-medium opacity-0 group-hover:opacity-100 transform translate-y-2 group-hover:translate-y-0 transition-all duration-300 hover:shadow-lg`}
                                            >
                                                <Mail className="h-4 w-4" />
                                                Send Email
                                            </a>
                                        )}
                                        {info.title === "Call Us" && (
                                            <a
                                                href={`tel:${info.details[0]?.replace(/[^+\d]/g, '')}`}
                                                className={`inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r ${info.color} text-white rounded-xl text-sm font-medium opacity-0 group-hover:opacity-100 transform translate-y-2 group-hover:translate-y-0 transition-all duration-300 hover:shadow-lg`}
                                            >
                                                <Phone className="h-4 w-4" />
                                                Call Now
                                            </a>
                                        )}
                                        {info.title === "Visit Us" && (
                                            <button
                                                onClick={() => window.open('https://maps.google.com/?q=' + encodeURIComponent(info.details.join(', ')), '_blank')}
                                                className={`inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r ${info.color} text-white rounded-xl text-sm font-medium opacity-0 group-hover:opacity-100 transform translate-y-2 group-hover:translate-y-0 transition-all duration-300 hover:shadow-lg`}
                                            >
                                                <MapPin className="h-4 w-4" />
                                                Get Directions
                                            </button>
                                        )}
                                    </div>
                                </div>
                            );
                        })}
                    </div>

                    {/* Enhanced Contact Form */}
                    <div className="bg-white dark:bg-gray-800 rounded-3xl shadow-2xl overflow-hidden border border-gray-100 dark:border-gray-700">
                        {/* Form Header with Gradient Background */}
                        <div className="bg-gradient-to-r from-indigo-600 to-purple-600 p-8 md:p-12 text-white relative overflow-hidden">
                            <div className="absolute inset-0 bg-black/10"></div>
                            <div className="relative z-10 text-center">
                                <div className="inline-flex items-center gap-2 bg-white/15 backdrop-blur-sm rounded-full px-4 py-2 mb-6">
                                    <MessageCircle className="h-5 w-5" />
                                    <span className="text-sm font-medium">Quick Response Guaranteed</span>
                                </div>
                                <h2 className="text-4xl font-bold mb-4">
                                    Send us a Message
                                </h2>
                                <p className="text-xl text-indigo-100 leading-relaxed">
                                    Fill out the form below and we'll get back to you within 24 hours.
                                    <span className="block mt-2 text-lg font-medium">Your success is our priority!</span>
                                </p>
                            </div>
                        </div>

                        <div className="p-8 md:p-12">

                            {submitted && (
                                <div className="mb-8 p-6 bg-green-50 dark:bg-green-900/30 border border-green-200 dark:border-green-800 rounded-2xl flex items-center gap-4">
                                    <div className="flex-shrink-0">
                                        <CheckCircle className="h-8 w-8 text-green-600 dark:text-green-400" />
                                    </div>
                                    <div>
                                        <h3 className="text-lg font-semibold text-green-800 dark:text-green-200">
                                            Message Sent Successfully!
                                        </h3>
                                        <p className="text-green-700 dark:text-green-300">
                                            Thank you for contacting us. We'll get back to you soon.
                                        </p>
                                    </div>
                                </div>
                            )}

                            <form onSubmit={handleSubmit} className="space-y-8">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                    <div className="relative group">
                                        <input
                                            type="text"
                                            value={data.name}
                                            onChange={(e) => setData('name', e.target.value)}
                                            className="w-full px-4 py-4 border-2 border-gray-200 dark:border-gray-600 rounded-2xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 dark:bg-gray-700 dark:text-white transition-all duration-300 bg-white dark:bg-gray-700 peer"
                                            placeholder=" "
                                            required
                                        />
                                        <label className="absolute left-4 top-4 text-gray-500 dark:text-gray-400 transition-all duration-300 peer-placeholder-shown:top-4 peer-placeholder-shown:text-base peer-placeholder-shown:text-gray-500 peer-focus:top-1 peer-focus:left-4 peer-focus:text-sm peer-focus:text-indigo-600 dark:peer-focus:text-indigo-400">
                                            Full Name *
                                        </label>
                                        {errors.name && (
                                            <p className="mt-3 text-sm text-red-600 dark:text-red-400 flex items-center gap-2 animate-fade-in">
                                                <span className="w-1.5 h-1.5 bg-red-600 rounded-full"></span>
                                                {errors.name}
                                            </p>
                                        )}
                                    </div>

                                    <div className="relative group">
                                        <input
                                            type="email"
                                            value={data.email}
                                            onChange={(e) => setData('email', e.target.value)}
                                            className="w-full px-4 py-4 border-2 border-gray-200 dark:border-gray-600 rounded-2xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 dark:bg-gray-700 dark:text-white transition-all duration-300 bg-white dark:bg-gray-700 peer"
                                            placeholder=" "
                                            required
                                        />
                                        <label className="absolute left-4 top-4 text-gray-500 dark:text-gray-400 transition-all duration-300 peer-placeholder-shown:top-4 peer-placeholder-shown:text-base peer-placeholder-shown:text-gray-500 peer-focus:top-1 peer-focus:left-4 peer-focus:text-sm peer-focus:text-indigo-600 dark:peer-focus:text-indigo-400">
                                            Email Address *
                                        </label>
                                        {errors.email && (
                                            <p className="mt-3 text-sm text-red-600 dark:text-red-400 flex items-center gap-2 animate-fade-in">
                                                <span className="w-1.5 h-1.5 bg-red-600 rounded-full"></span>
                                                {errors.email}
                                            </p>
                                        )}
                                    </div>
                                </div>

                                <div className="relative group">
                                    <input
                                        type="text"
                                        value={data.subject}
                                        onChange={(e) => setData('subject', e.target.value)}
                                        className="w-full px-4 py-4 border-2 border-gray-200 dark:border-gray-600 rounded-2xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 dark:bg-gray-700 dark:text-white transition-all duration-300 bg-white dark:bg-gray-700 peer"
                                        placeholder=" "
                                        required
                                    />
                                    <label className="absolute left-4 top-4 text-gray-500 dark:text-gray-400 transition-all duration-300 peer-placeholder-shown:top-4 peer-placeholder-shown:text-base peer-placeholder-shown:text-gray-500 peer-focus:top-1 peer-focus:left-4 peer-focus:text-sm peer-focus:text-indigo-600 dark:peer-focus:text-indigo-400">
                                        Subject *
                                    </label>
                                    {errors.subject && (
                                        <p className="mt-3 text-sm text-red-600 dark:text-red-400 flex items-center gap-2 animate-fade-in">
                                            <span className="w-1.5 h-1.5 bg-red-600 rounded-full"></span>
                                            {errors.subject}
                                        </p>
                                    )}
                                </div>

                                <div className="relative group">
                                    <textarea
                                        value={data.message}
                                        onChange={(e) => setData('message', e.target.value)}
                                        rows={6}
                                        className="w-full px-4 py-4 border-2 border-gray-200 dark:border-gray-600 rounded-2xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 dark:bg-gray-700 dark:text-white transition-all duration-300 bg-white dark:bg-gray-700 peer resize-none"
                                        placeholder=" "
                                        required
                                    ></textarea>
                                    <label className="absolute left-4 top-4 text-gray-500 dark:text-gray-400 transition-all duration-300 peer-placeholder-shown:top-4 peer-placeholder-shown:text-base peer-placeholder-shown:text-gray-500 peer-focus:top-1 peer-focus:left-4 peer-focus:text-sm peer-focus:text-indigo-600 dark:peer-focus:text-indigo-400">
                                        Message *
                                    </label>
                                    {errors.message && (
                                        <p className="mt-3 text-sm text-red-600 dark:text-red-400 flex items-center gap-2 animate-fade-in">
                                            <span className="w-1.5 h-1.5 bg-red-600 rounded-full"></span>
                                            {errors.message}
                                        </p>
                                    )}
                                </div>

                                <div className="flex flex-col sm:flex-row gap-6 pt-6">
                                    <button
                                        type="submit"
                                        disabled={processing}
                                        className="flex-1 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white font-bold py-5 px-10 rounded-2xl hover:shadow-2xl hover:scale-105 transition-all duration-300 flex items-center justify-center gap-3 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100 group relative overflow-hidden"
                                    >
                                        <div className="absolute inset-0 bg-gradient-to-r from-white/0 to-white/20 transform -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-700"></div>
                                        {processing ? (
                                            <>
                                                <div className="w-6 h-6 border-2 border-white border-t-transparent rounded-full animate-spin relative z-10"></div>
                                                <span className="relative z-10">Sending...</span>
                                            </>
                                        ) : (
                                            <>
                                                <Send className="h-6 w-6 relative z-10 group-hover:translate-x-1 transition-transform duration-300" />
                                                <span className="relative z-10">Send Message</span>
                                            </>
                                        )}
                                    </button>

                                    <button
                                        type="button"
                                        onClick={() => reset()}
                                        className="px-10 py-5 border-2 border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-2xl hover:bg-gray-50 dark:hover:bg-gray-700 hover:border-gray-400 dark:hover:border-gray-500 transition-all duration-300 font-semibold group"
                                    >
                                        <span className="group-hover:text-gray-900 dark:group-hover:text-white transition-colors duration-300">
                                            Clear Form
                                        </span>
                                    </button>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </AppLayout>
    );
}
