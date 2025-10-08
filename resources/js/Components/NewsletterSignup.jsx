export default function NewsletterSignup() {
    return (
        <div className="bg-gradient-to-r from-indigo-600 to-purple-600 rounded-3xl p-12 text-center shadow-2xl relative overflow-hidden">
            <h2 className="text-3xl font-bold text-white mb-4">Subscribe to Our Newsletter</h2>
            <p className="text-indigo-100 mb-6">Get the latest courses, tips, and updates straight to your inbox.</p>
            <form className="flex flex-col sm:flex-row justify-center gap-4 max-w-xl mx-auto">
                <input
                    type="email"
                    placeholder="Enter your email"
                    className="flex-1 px-4 py-3 rounded-xl border border-transparent focus:outline-none focus:ring-2 focus:ring-white text-gray-900"
                />
                <button
                    type="submit"
                    className="px-6 py-3 bg-white text-indigo-600 font-bold rounded-xl hover:scale-105 transition transform shadow-lg"
                >
                    Subscribe
                </button>
            </form>
            {/* Decorative Shapes */}
            <div className="absolute -top-16 -left-16 w-48 h-48 bg-white/10 rounded-full blur-3xl animate-pulse"></div>
            <div className="absolute -bottom-16 -right-16 w-64 h-64 bg-white/5 rounded-full blur-3xl animate-pulse"></div>
        </div>
    );
}
