import { useState } from "react";
import { ChevronDown, ChevronUp, HelpCircle } from "lucide-react";

export default function FAQ() {
    const [openItems, setOpenItems] = useState({});

    const toggleItem = (index) => {
        setOpenItems(prev => ({
            ...prev,
            [index]: !prev[index]
        }));
    };

    const faqs = [
        {
            question: "How long does it take to learn Japanese with Sunsoid?",
            answer: "Most students achieve conversational fluency (JLPT N3 level) in 4-6 months with our intensive program. Advanced proficiency (N1 level) typically takes 8-12 months. However, individual results vary based on study time and dedication. Our personalized learning plans adapt to your pace and goals."
        },
        {
            question: "Do you offer visa preparation courses?",
            answer: "Yes! We specialize in visa preparation courses for working holiday, student, and spouse visas. Our comprehensive program includes language training, cultural orientation, interview preparation, and document assistance. We've helped over 500 students successfully obtain their Japanese visas."
        },
        {
            question: "What makes Sunsoid different from other language schools?",
            answer: "Sunsoid combines traditional teaching methods with cutting-edge technology. Our native Japanese instructors provide personalized attention, while our AI-powered platform offers 24/7 practice opportunities. We focus on practical, real-world Japanese that you'll actually use in Japan, not just textbook language."
        },
        {
            question: "Can I get a job in Japan after completing your courses?",
            answer: "Many of our graduates have successfully found employment in Japan. We offer career counseling, resume writing in Japanese, and interview preparation. Our business Japanese courses specifically prepare students for professional environments. While we don't guarantee employment, our 95% success rate speaks to our effectiveness."
        },
        {
            question: "Do you provide certificates upon completion?",
            answer: "Yes, all our courses come with official certificates of completion. These are recognized by employers and immigration offices worldwide. For JLPT preparation courses, we also help you register for and prepare for the official JLPT exams. Our certificates include detailed information about your language proficiency level."
        },
        {
            question: "What if I'm not satisfied with the course?",
            answer: "We offer a 30-day money-back guarantee for all our courses. If you're not completely satisfied within the first 30 days, we'll refund your payment in full, no questions asked. Additionally, you can switch between course levels or instructors at any time to find the best fit for your learning style."
        },
        {
            question: "Do you offer one-on-one tutoring?",
            answer: "Absolutely! We offer flexible one-on-one tutoring sessions with our expert instructors. You can schedule sessions around your availability, and our tutors provide personalized feedback and lesson plans. One-on-one tutoring is included in our Professional and Premium plans, or can be added to any course for an additional fee."
        },
        {
            question: "Can I study at my own pace?",
            answer: "Yes! Our courses are designed for self-paced learning with 24/7 access to all materials. However, we recommend following our structured curriculum for optimal results. You can also combine self-paced learning with live classes and tutoring sessions. Our platform tracks your progress and suggests the optimal study schedule based on your goals."
        }
    ];

    return (
        <section id="faq" className="py-20 px-6 max-w-4xl mx-auto">
            {/* Header */}
            <div className="text-center mb-16">
                <div className="inline-flex items-center gap-2 bg-gradient-to-r from-indigo-100 to-purple-100 dark:from-indigo-900/30 dark:to-purple-900/30 rounded-full px-6 py-3 mb-6">
                    <HelpCircle className="w-4 h-4 text-indigo-600" />
                    <span className="text-sm font-semibold text-indigo-700 dark:text-indigo-300">FAQ</span>
                </div>
                <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-6">
                    Frequently Asked <span className="bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">Questions</span>
                </h2>
                <p className="text-xl text-gray-600 dark:text-gray-300 leading-relaxed">
                    Get answers to common questions about our courses, teaching methods, and success rates.
                </p>
            </div>

            {/* FAQ Items */}
            <div className="space-y-4">
                {faqs.map((faq, index) => (
                    <div
                        key={index}
                        className="bg-white dark:bg-gray-800/50 backdrop-blur-sm rounded-2xl shadow-lg border border-gray-100 dark:border-gray-700 overflow-hidden"
                    >
                        {/* Question */}
                        <button
                            onClick={() => toggleItem(index)}
                            className="w-full px-6 py-6 text-left flex items-center justify-between hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors duration-200 focus:outline-none focus:ring-4 focus:ring-indigo-500/20"
                        >
                            <h3 className="text-lg font-semibold text-gray-900 dark:text-white pr-4">
                                {faq.question}
                            </h3>
                            <div className="flex-shrink-0">
                                {openItems[index] ? (
                                    <ChevronUp className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
                                ) : (
                                    <ChevronDown className="w-5 h-5 text-gray-400" />
                                )}
                            </div>
                        </button>

                        {/* Answer */}
                        <div className={`overflow-hidden transition-all duration-300 ${
                            openItems[index] ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
                        }`}>
                            <div className="px-6 pb-6">
                                <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                                    {faq.answer}
                                </p>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {/* Contact CTA */}
            <div className="mt-16 text-center">
                <div className="bg-gradient-to-r from-indigo-50 to-purple-50 dark:from-indigo-900/20 dark:to-purple-900/20 rounded-3xl p-8 border border-indigo-100 dark:border-indigo-800">
                    <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                        Still have questions?
                    </h3>
                    <p className="text-gray-600 dark:text-gray-300 mb-6 max-w-2xl mx-auto">
                        Our student support team is here to help you make the right choice for your Japanese learning journey.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <a
                            href="/contact"
                            className="inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-bold rounded-full shadow-lg transform transition hover:scale-105 hover:shadow-xl"
                        >
                            Contact Support
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                            </svg>
                        </a>
                        <a
                            href="tel:+1234567890"
                            className="inline-flex items-center gap-3 px-8 py-4 rounded-full border-2 border-indigo-600 text-indigo-600 dark:text-indigo-400 dark:border-indigo-400 font-bold hover:bg-indigo-600 hover:text-white dark:hover:bg-indigo-400 dark:hover:text-white transition-all duration-300"
                        >
                            Call Now
                        </a>
                    </div>
                </div>
            </div>
        </section>
    );
}
