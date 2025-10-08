import { Head } from "@inertiajs/react";
import AppLayout from "@/Layouts/AppLayout";
import { useState } from "react";
import HeroSection from "@/Components/HeroSection";
import WhyChooseUs from "@/Components/WhyChooseUs";
import SuccessStories from "@/Components/SuccessStories";
import ExpertInstructors from "@/Components/ExpertInstructors";
import LearningPath from "@/Components/LearningPath";
import PricingPreview from "@/Components/PricingPreview";
import LiveClasses from "@/Components/LiveClasses";
import CoursesGrid from "@/Components/CoursesGrid";
import Features from "@/Components/Features";
import Testimonials from "@/Components/Testimonials";
import FAQ from "@/Components/FAQ";
import BlogPreview from "@/Components/BlogPreview";
import NewsletterSignup from "@/Components/NewsletterSignup";

export default function Home({ courses = [], testimonials = [], blogPosts = [] }) {
    const [search, setSearch] = useState("");
    const [category, setCategory] = useState("all");

    const categories = ["all", "beginner", "jlpt", "business", "visa"];

    const filteredCourses = courses.filter(course =>
        (category === "all" || course.category === category) &&
        course.title.toLowerCase().includes(search.toLowerCase())
    );

    return (
        <AppLayout>
            <Head title="Sunsoid Language Academy - Premium Japanese Learning" />

            {/* Hero Section */}
            <HeroSection className="relative z-10" />
         {/* Features - Existing Component */}
            <section className="py-16 px-6 max-w-7xl mx-auto">
                <Features />
            </section>



            {/* Courses Grid */}
            <section className="py-12 px-6 max-w-7xl mx-auto">
                <CoursesGrid courses={filteredCourses} />
            </section>
            {/* Why Choose Us - Value Proposition */}
            <WhyChooseUs />

            {/* Success Stories - Social Proof */}
            <SuccessStories />

            {/* Expert Instructors - Credibility */}
            <ExpertInstructors />

            {/* Learning Path - Clear Progression */}
            <LearningPath />

            {/* Pricing Preview - Monetization */}
            <PricingPreview />

            {/* Live Classes - Engagement */}
            <LiveClasses />

            {/* Testimonials */}
            <section className="py-16 px-6 max-w-7xl mx-auto">
                <Testimonials
                    testimonials={testimonials || []}
                    loading={false}
                    error={null}
                />
            </section>

            {/* FAQ - Address Concerns */}
            <FAQ />
            {/* Blog / Insights */}
            <section className="py-16 px-6 max-w-7xl mx-auto">
                <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-8 text-center">
                    Latest from Our Blog
                </h2>
                <BlogPreview posts={blogPosts || []} />
            </section>

            {/* Newsletter Signup */}
            <section className="py-16 px-6 max-w-7xl mx-auto">
                <NewsletterSignup />
            </section>
        </AppLayout>
    );
}
