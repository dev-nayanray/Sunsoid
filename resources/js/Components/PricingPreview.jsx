import { Check, Star, Zap, Crown, Users } from "lucide-react";

export default function PricingPreview() {
    const plans = [
        {
            name: "Starter",
            price: "$49",
            period: "/month",
            description: "Perfect for beginners starting their Japanese journey",
            icon: <Users className="h-6 w-6" />,
            color: "from-blue-500 to-indigo-600",
            bgColor: "from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/20",
            features: [
                "Basic Japanese (N5-N4 level)",
                "24/7 course access",
                "Practice exercises",
                "Mobile app access",
                "Email support",
                "Progress tracking"
            ],
            popular: false,
            cta: "Start Free Trial"
        },
        {
            name: "Professional",
            price: "$99",
            period: "/month",
            description: "Ideal for career advancement and JLPT preparation",
            icon: <Zap className="h-6 w-6" />,
            color: "from-purple-500 to-pink-600",
            bgColor: "from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20",
            features: [
                "Everything in Starter",
                "JLPT N3-N2 preparation",
                "Business Japanese modules",
                "Live conversation practice",
                "1-on-1 tutoring (2 sessions/month)",
                "Certificate of completion",
                "Priority support"
            ],
            popular: true,
            cta: "Most Popular"
        },
        {
            name: "Premium",
            price: "$199",
            period: "/month",
            description: "Complete mastery with intensive visa and career support",
            icon: <Crown className="h-6 w-6" />,
            color: "from-amber-500 to-orange-600",
            bgColor: "from-amber-50 to-orange-50 dark:from-amber-900/20 dark:to-orange-900/20",
            features: [
                "Everything in Professional",
                "JLPT N1 preparation",
                "Visa application support",
                "Interview preparation",
                "Unlimited 1-on-1 tutoring",
                "Career counseling",
                "Job placement assistance",
                "Native speaker conversation"
            ],
            popular: false,
            cta: "Go Premium"
        }
    ];

    return (
        <section className="py-20 px-6 max-w-7xl mx-auto">
            {/* Header */}
            <div className="text-center mb-16">
                <div className="inline-flex items-center gap-2 bg-gradient-to-r from-indigo-100 to-purple-100 dark:from-indigo-900/30 dark:to-purple-900/30 rounded-full px-6 py-3 mb-6">
                    <Star className="w-4 h-4 text-indigo-600" />
                    <span className="text-sm font-semibold text-indigo-700 dark:text-indigo-300">Pricing Plans</span>
                </div>
                <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-6">
                    Choose Your <span className="bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">Learning Path</span>
                </h2>
                <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto leading-relaxed">
                    Start with our flexible plans designed to fit your goals and budget. All plans include our core curriculum with expert instruction.
                </p>
            </div>

            {/* Pricing Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
                {plans.map((plan, idx) => (
                    <div
                        key={idx}
                        className={`relative bg-white dark:bg-gray-800/50 backdrop-blur-sm rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 border-2 ${
                            plan.popular
                                ? 'border-indigo-500 dark:border-indigo-400 scale-105'
                                : 'border-gray-100 dark:border-gray-700 hover:border-indigo-200 dark:hover:border-indigo-600'
                        }`}
                    >
                        {/* Popular Badge */}
                        {plan.popular && (
                            <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                                <div className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white px-6 py-2 rounded-full text-sm font-bold shadow-lg">
                                    Most Popular
                                </div>
                            </div>
                        )}

                        {/* Header */}
                        <div className={`p-8 pb-6 ${plan.popular ? 'pt-12' : ''}`}>
                            <div className="text-center">
                                {/* Icon */}
                                <div className={`inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r ${plan.color} text-white rounded-2xl mb-6 shadow-lg`}>
                                    {plan.icon}
                                </div>

                                {/* Name and Price */}
                                <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                                    {plan.name}
                                </h3>
                                <div className="mb-4">
                                    <span className="text-4xl font-bold text-gray-900 dark:text-white">
                                        {plan.price}
                                    </span>
                                    <span className="text-gray-600 dark:text-gray-300">
                                        {plan.period}
                                    </span>
                                </div>
                                <p className="text-gray-600 dark:text-gray-300 text-sm">
                                    {plan.description}
                                </p>
                            </div>
                        </div>

                        {/* Features */}
                        <div className="px-8 pb-8">
                            <ul className="space-y-4 mb-8">
                                {plan.features.map((feature, featureIdx) => (
                                    <li key={featureIdx} className="flex items-start gap-3">
                                        <div className="flex-shrink-0 w-5 h-5 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center mt-0.5">
                                            <Check className="w-3 h-3 text-green-600 dark:text-green-400" />
                                        </div>
                                        <span className="text-gray-700 dark:text-gray-300 text-sm">
                                            {feature}
                                        </span>
                                    </li>
                                ))}
                            </ul>

                            {/* CTA Button */}
                            <button className={`w-full py-4 px-6 rounded-2xl font-bold transition-all duration-300 transform hover:scale-105 shadow-lg ${
                                plan.popular
                                    ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white hover:shadow-xl'
                                    : 'bg-gray-100 dark:bg-gray-700 text-gray-900 dark:text-white hover:bg-gray-200 dark:hover:bg-gray-600'
                            }`}>
                                {plan.cta}
                            </button>
                        </div>

                        {/* Background decoration */}
                        <div className={`absolute top-0 right-0 w-20 h-20 bg-gradient-to-br ${plan.bgColor} rounded-full -z-10 opacity-50`}></div>
                    </div>
                ))}
            </div>

            {/* Bottom Section */}
            <div className="mt-16 text-center">
                <div className="bg-gradient-to-r from-gray-50 to-gray-100 dark:from-gray-800/50 dark:to-gray-700/50 rounded-3xl p-8 md:p-12">
                    <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                        All Plans Include
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
                        <div className="flex items-center gap-3">
                            <div className="w-8 h-8 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center">
                                <Check className="w-4 h-4 text-green-600 dark:text-green-400" />
                            </div>
                            <span className="text-gray-700 dark:text-gray-300">30-day money-back guarantee</span>
                        </div>
                        <div className="flex items-center gap-3">
                            <div className="w-8 h-8 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center">
                                <Check className="w-4 h-4 text-green-600 dark:text-green-400" />
                            </div>
                            <span className="text-gray-700 dark:text-gray-300">Cancel anytime, no fees</span>
                        </div>
                        <div className="flex items-center gap-3">
                            <div className="w-8 h-8 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center">
                                <Check className="w-4 h-4 text-green-600 dark:text-green-400" />
                            </div>
                            <span className="text-gray-700 dark:text-gray-300">Lifetime access to materials</span>
                        </div>
                    </div>
                </div>
            </div>

            {/* FAQ Link */}
            <div className="text-center mt-12">
                <p className="text-gray-600 dark:text-gray-300 mb-4">
                    Have questions about our pricing?
                </p>
                <a
                    href="#faq"
                    className="inline-flex items-center gap-2 text-indigo-600 dark:text-indigo-400 font-semibold hover:underline"
                >
                    View FAQ
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                    </svg>
                </a>
            </div>
        </section>
    );
}
