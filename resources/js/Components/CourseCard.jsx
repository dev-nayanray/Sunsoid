import { Link } from '@inertiajs/react';
import { useState } from 'react';
import { ShoppingCart, Heart, Eye, Clock, Users, Star, BookOpen, Sparkles, Minus, Plus, CreditCard } from "lucide-react";
import { useCart } from '@/Context/CartContext';

export default function CourseCard({ course }) {
    const { addToCart } = useCart();
    const [quantity, setQuantity] = useState(1);
    const [isWishlisted, setIsWishlisted] = useState(false);
    const [hovered, setHovered] = useState(false);

    const handleAddToCart = () => {
        addToCart({ ...course, quantity });
    };

    const toggleWishlist = (e) => {
        e.preventDefault();
        e.stopPropagation();
        setIsWishlisted(!isWishlisted);
    };

    const handleQuantityChange = (value) => {
        setQuantity(Math.max(1, value));
    };

    return (
        <div
            className="bg-white dark:bg-gray-800 rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-500 group relative flex flex-col overflow-hidden border border-gray-100 dark:border-gray-700 hover:border-indigo-200 dark:hover:border-indigo-600 cursor-pointer transform hover:-translate-y-2"
            onMouseEnter={() => setHovered(true)}
            onMouseLeave={() => setHovered(false)}
        >
            {/* Enhanced Image Section */}
            <div className="relative overflow-hidden">
                <img
                    src={course.image || 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRbDIgk1luhgp8ou1SfoFuZJuNjTiTGDINQ9Q&s'}
                    alt={course.title}
                    className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-700"
                    loading="lazy"
                    onError={(e) => {
                        e.target.src = 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRbDIgk1luhgp8ou1SfoFuZJuNjTiTGDINQ9Q&s';
                    }}
                />

                {/* Enhanced Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

                {/* Wishlist Button */}
                <button
                    onClick={toggleWishlist}
                    className={`absolute top-4 left-4 w-10 h-10 rounded-full backdrop-blur-sm border transition-all duration-300 transform ${
                        isWishlisted
                            ? 'bg-red-500 text-white border-red-500 scale-110'
                            : 'bg-white/20 text-white border-white/30 hover:bg-white/30 hover:scale-110'
                    }`}
                >
                    <Heart className={`h-5 w-5 mx-auto transition-all duration-300 ${isWishlisted ? 'fill-current' : ''}`} />
                </button>

                {/* Quick View Button */}
                <button
                    className="absolute top-4 right-4 w-10 h-10 bg-white/20 backdrop-blur-sm text-white rounded-full border border-white/30 hover:bg-white/30 transition-all duration-300 transform opacity-0 group-hover:opacity-100 hover:scale-110"
                >
                    <Eye className="h-5 w-5 mx-auto" />
                </button>

                {/* Price Badge - Enhanced */}
                <div className="absolute bottom-4 right-4 bg-gradient-to-r from-indigo-500 to-purple-600 text-white font-bold px-4 py-2 rounded-2xl shadow-lg text-sm transform group-hover:scale-105 transition-transform duration-300">
                    ${course.price}
                </div>

                {/* Level Badge */}
                <div className="absolute bottom-4 left-4 bg-white/95 dark:bg-gray-800/95 backdrop-blur-sm text-gray-900 dark:text-white font-semibold px-3 py-1 rounded-full shadow-lg text-xs border border-white/20">
                    {course.level || 'Beginner'}
                </div>

                {/* Rating Badge */}
                <div className="absolute top-16 left-4 bg-black/70 backdrop-blur-sm text-white px-3 py-1 rounded-full shadow-lg text-xs flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                    <span>{course.rating || '4.5'}</span>
                </div>

                {/* Decorative Sparkles */}
                <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                    <Sparkles className="h-8 w-8 text-yellow-300 animate-pulse" />
                </div>
            </div>

            {/* Enhanced Content Section */}
            <div className="p-6 flex flex-col h-full">
                <h3 className="text-xl font-bold text-gray-900 dark:text-white group-hover:text-indigo-600 transition-colors duration-300 mb-3 line-clamp-2 leading-tight">
                    {course.title}
                </h3>

                <p className="text-gray-600 dark:text-gray-300 text-sm line-clamp-3 mb-4 flex-grow leading-relaxed">
                    {course.description}
                </p>

                {/* Enhanced Course Stats */}
                <div className="flex items-center justify-between text-xs text-gray-500 dark:text-gray-400 mb-6 space-x-4">
                    <div className="flex items-center gap-1 bg-gray-50 dark:bg-gray-700 px-2 py-1 rounded-lg">
                        <Clock size={14} className="text-indigo-500" />
                        <span>{course.duration || '8 weeks'}</span>
                    </div>
                    <div className="flex items-center gap-1 bg-gray-50 dark:bg-gray-700 px-2 py-1 rounded-lg">
                        <BookOpen size={14} className="text-purple-500" />
                        <span>{course.lessons || '12'} lessons</span>
                    </div>
                    <div className="flex items-center gap-1 bg-gray-50 dark:bg-gray-700 px-2 py-1 rounded-lg">
                        <Users size={14} className="text-green-500" />
                        <span>{course.students || '150'}</span>
                    </div>
                </div>

                {/* Quantity Selector - Enhanced */}
                <div className="mb-4">
                    <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Quantity:</span>
                        <span className="text-sm text-gray-500 dark:text-gray-400">
                            ${(course.price * quantity).toFixed(2)}
                        </span>
                    </div>
                    <div className="flex items-center border border-gray-200 dark:border-gray-600 rounded-2xl overflow-hidden bg-gray-50 dark:bg-gray-700">
                        <button
                            onClick={() => handleQuantityChange(quantity - 1)}
                            className="px-3 py-2 bg-gray-100 dark:bg-gray-600 hover:bg-gray-200 dark:hover:bg-gray-500 transition-colors duration-200"
                            disabled={quantity <= 1}
                        >
                            <Minus size={14} className="text-gray-600 dark:text-gray-300" />
                        </button>
                        <input
                            type="number"
                            min="1"
                            value={quantity}
                            onChange={(e) => handleQuantityChange(parseInt(e.target.value) || 1)}
                            className="w-16 px-2 py-2 text-center border-0 focus:ring-0 bg-transparent text-gray-800 dark:text-white font-medium"
                        />
                        <button
                            onClick={() => handleQuantityChange(quantity + 1)}
                            className="px-3 py-2 bg-gray-100 dark:bg-gray-600 hover:bg-gray-200 dark:hover:bg-gray-500 transition-colors duration-200"
                        >
                            <Plus size={14} className="text-gray-600 dark:text-gray-300" />
                        </button>
                    </div>
                </div>

                {/* Enhanced Action Buttons */}
                <div className="mt-auto space-y-3">
                    <button
                        onClick={handleAddToCart}
                        className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-gradient-to-r from-red-500 to-pink-600 hover:from-red-600 hover:to-pink-700 text-white rounded-2xl font-semibold shadow-lg hover:scale-105 hover:shadow-xl transition-all duration-300 transform group relative overflow-hidden"
                    >
                        <div className="absolute inset-0 bg-gradient-to-r from-white/0 to-white/20 transform -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-700"></div>
                        <ShoppingCart size={16} className="relative z-10" />
                        <span className="relative z-10">Add to Cart</span>
                    </button>
                    <Link
                        href={`/courses/${course.slug}`}
                        className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 text-white rounded-2xl font-semibold shadow-lg hover:scale-105 hover:shadow-xl transition-all duration-300 transform group relative overflow-hidden text-center"
                    >
                        <div className="absolute inset-0 bg-gradient-to-r from-white/0 to-white/20 transform -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-700"></div>
                        <CreditCard size={16} className="relative z-10" />
                        <span className="relative z-10">View Details</span>
                    </Link>
                </div>
            </div>

            {/* Enhanced Ribbons */}
            {course.is_new && (
                <div className="absolute top-0 left-0 bg-gradient-to-r from-yellow-400 to-orange-500 text-white font-bold text-xs px-4 py-2 rounded-br-2xl shadow-lg transform -rotate-12 origin-top-left">
                    NEW
                </div>
            )}
            {course.is_popular && (
                <div className="absolute top-0 right-0 bg-gradient-to-r from-green-400 to-teal-500 text-white font-bold text-xs px-4 py-2 rounded-bl-2xl shadow-lg transform rotate-12 origin-top-right">
                    POPULAR
                </div>
            )}

            {/* Decorative Elements */}
            <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-indigo-100/30 to-purple-100/30 dark:from-indigo-900/20 dark:to-purple-900/20 rounded-full -z-10 group-hover:scale-110 transition-transform duration-500"></div>
        </div>
    );
}
