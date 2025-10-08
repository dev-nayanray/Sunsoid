export default function CallToAction() {
    return (
        <section className="relative py-24 px-6 md:px-12 bg-gradient-to-r from-indigo-700 to-purple-600 text-white text-center overflow-hidden rounded-3xl shadow-2xl">
            
            {/* Decorative floating circles */}
            <div className="absolute -top-16 -left-16 w-72 h-72 bg-white/10 rounded-full animate-pulse"></div>
            <div className="absolute -bottom-20 -right-16 w-96 h-96 bg-white/5 rounded-full animate-pulse"></div>

            <h2 className="text-4xl md:text-5xl font-extrabold mb-6 drop-shadow-lg">
                Ready to Start Learning?
            </h2>
            <p className="mb-8 text-lg md:text-2xl text-white/90 max-w-2xl mx-auto drop-shadow-md">
                Enroll in a course today and take the first step toward mastering your language goals!
            </p>
            
            <a
                href="/checkout"
                className="inline-flex items-center gap-3 px-10 py-4 bg-white text-indigo-700 font-bold rounded-full shadow-lg transform transition hover:scale-105 hover:shadow-xl"
            >
                <svg 
                    xmlns="http://www.w3.org/2000/svg" 
                    className="h-6 w-6" 
                    fill="none" 
                    viewBox="0 0 24 24" 
                    stroke="currentColor"
                >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
                Go to Cart
            </a>

            {/* Subtle glow at the bottom */}
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-64 h-32 bg-white/10 rounded-full blur-3xl"></div>
        </section>
    );
}
