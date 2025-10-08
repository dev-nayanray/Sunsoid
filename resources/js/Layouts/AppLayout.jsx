import { Link, usePage } from "@inertiajs/react";
import { Inertia } from "@inertiajs/inertia";
import { useState, useEffect, useRef } from "react";
import { Menu, X, User, LogOut, BookOpen, Mail, Phone, ShoppingCart, Settings, UserCircle, Heart, CreditCard } from "lucide-react";
import { useCart } from "@/Context/CartContext";

export default function AppLayout({ children }) {
    const { auth } = usePage().props;
    const { cartItems, getCartTotal, getCartCount } = useCart();
    const [dropdownOpen, setDropdownOpen] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const [cartOpen, setCartOpen] = useState(false);

    // Refs for dropdowns
    const dropdownRef = useRef(null);
    const cartRef = useRef(null);

    // Calculate cart count and total reactively
    const cartCount = cartItems.reduce((total, item) => total + item.quantity, 0);
    const cartTotal = cartItems.reduce((total, item) => total + (item.price * item.quantity), 0);

    // Close dropdowns when clicking outside
    useEffect(() => {
        const handleClickOutside = (event) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
                setDropdownOpen(false);
            }
            if (cartRef.current && !cartRef.current.contains(event.target)) {
                setCartOpen(false);
            }
        };

        document.addEventListener('mousedown', handleClickOutside);
        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, []);

    return (
        <div className="bg-gray-50 dark:bg-gray-900 min-h-screen flex flex-col">
            {/* Header */}
            <header className="bg-white dark:bg-gray-800 shadow-sm border-b border-gray-100 dark:border-gray-700 sticky top-0 z-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between h-16 lg:h-20 items-center">
                        {/* Logo */}
                        <Link href="/" className="flex items-center gap-3 group">
                            <div className="bg-gradient-to-r from-indigo-600 to-purple-600 p-2 rounded-xl group-hover:scale-105 transition-transform duration-300">
                                <BookOpen className="h-6 w-6 text-white" />
                            </div>
                            <div className="hidden sm:block">
                                <h1 className="text-xl lg:text-2xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
                                    Sunsoid Language Academy
                                </h1>
                            </div>
                        </Link>

                        {/* Desktop Navigation */}
                        <nav className="hidden md:flex items-center space-x-6">
                            <Link
                                href="/courses"
                                className="text-gray-700 dark:text-gray-200 hover:text-indigo-600 dark:hover:text-indigo-400 font-medium transition-colors duration-300 relative group"
                            >
                                Courses
                                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-indigo-600 group-hover:w-full transition-all duration-300"></span>
                            </Link>
                            <Link
                                href="/contact"
                                className="text-gray-700 dark:text-gray-200 hover:text-indigo-600 dark:hover:text-indigo-400 font-medium transition-colors duration-300 relative group"
                            >
                                Contact
                                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-indigo-600 group-hover:w-full transition-all duration-300"></span>
                            </Link>

                            {/* Cart Icon */}
                            <div className="relative" ref={cartRef}>
                                <button
                                    onClick={() => setCartOpen(!cartOpen)}
                                    className="relative p-2 text-gray-700 dark:text-gray-200 hover:text-indigo-600 dark:hover:text-indigo-400 hover:bg-gray-50 dark:hover:bg-gray-700 rounded-xl transition-all duration-300"
                                >
                                    <ShoppingCart className="h-5 w-5" />
                                    {cartCount > 0 && (
                                        <span className="absolute -top-1 -right-1 bg-gradient-to-r from-red-500 to-pink-500 text-white text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center">
                                            {cartCount}
                                        </span>
                                    )}
                                </button>

                                {/* Cart Dropdown */}
                                {cartOpen && (
                                    <div className="absolute right-0 mt-2 w-80 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-2xl shadow-xl z-50">
                                        <div className="p-4">
                                            <h3 className="font-semibold text-gray-900 dark:text-white mb-4">Shopping Cart</h3>
                                            {cartItems.length > 0 ? (
                                                <>
                                                    <div className="space-y-3 mb-4">
                                                        {cartItems.map((item) => (
                                                            <div key={item.id} className="flex items-center gap-3 p-2 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700">
                                                                <div className="flex-1">
                                                                    <p className="text-sm font-medium text-gray-900 dark:text-white">{item.name}</p>
                                                                    <p className="text-sm text-gray-600 dark:text-gray-300">${item.price} × {item.quantity}</p>
                                                                </div>
                                                                <span className="font-semibold text-indigo-600">${item.price * item.quantity}</span>
                                                            </div>
                                                        ))}
                                                    </div>
                                                    <div className="border-t border-gray-200 dark:border-gray-700 pt-3 mb-4">
                                                        <div className="flex justify-between items-center">
                                                            <span className="font-semibold text-gray-900 dark:text-white">Total:</span>
                                                            <span className="font-bold text-lg text-indigo-600">${cartTotal}</span>
                                                        </div>
                                                    </div>
                                                    <Link
                                                        href="/checkout"
                                                        className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-medium py-2 px-4 rounded-xl hover:shadow-lg transition-all duration-300 flex items-center justify-center gap-2"
                                                        onClick={() => setCartOpen(false)}
                                                    >
                                                        <CreditCard className="h-4 w-4" />
                                                        Checkout
                                                    </Link>
                                                </>
                                            ) : (
                                                <p className="text-gray-600 dark:text-gray-300 text-center py-4">Your cart is empty</p>
                                            )}
                                        </div>
                                    </div>
                                )}
                            </div>

                            {/* Auth Links */}
                            {auth.user ? (
                                <div className="relative" ref={dropdownRef}>
                                    <button
                                        onClick={() => setDropdownOpen(!dropdownOpen)}
                                        className="flex items-center gap-2 text-gray-700 dark:text-gray-200 hover:text-indigo-600 dark:hover:text-indigo-400 px-4 py-2 rounded-xl hover:bg-gray-50 dark:hover:bg-gray-700 transition-all duration-300"
                                    >
                                        <div className="w-8 h-8 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-full flex items-center justify-center">
                                            <User className="h-4 w-4 text-white" />
                                        </div>
                                        <span className="font-medium">{auth.user.name}</span>
                                    </button>

                                    {dropdownOpen && (
                                        <div className="absolute right-0 mt-2 w-56 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-2xl shadow-xl z-50 py-2">
                                            <Link
                                                href="/profile"
                                                className="flex items-center gap-3 px-4 py-3 text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-xl transition-colors duration-300"
                                                onClick={() => setDropdownOpen(false)}
                                            >
                                                <UserCircle className="h-4 w-4" />
                                                My Profile
                                            </Link>
                                            <Link
                                                href="/my-courses"
                                                className="flex items-center gap-3 px-4 py-3 text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-xl transition-colors duration-300"
                                                onClick={() => setDropdownOpen(false)}
                                            >
                                                <BookOpen className="h-4 w-4" />
                                                My Courses
                                            </Link>
                                            <Link
                                                href="/wishlist"
                                                className="flex items-center gap-3 px-4 py-3 text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-xl transition-colors duration-300"
                                                onClick={() => setDropdownOpen(false)}
                                            >
                                                <Heart className="h-4 w-4" />
                                                Wishlist
                                            </Link>
                                            <Link
                                                href="/settings"
                                                className="flex items-center gap-3 px-4 py-3 text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-xl transition-colors duration-300"
                                                onClick={() => setDropdownOpen(false)}
                                            >
                                                <Settings className="h-4 w-4" />
                                                Settings
                                            </Link>
                                            <div className="border-t border-gray-200 dark:border-gray-700 my-2"></div>
                                            <Link
                                                href="#"
                                                onClick={() => Inertia.post("/logout")}
                                                className="flex items-center gap-3 px-4 py-3 text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-xl transition-colors duration-300"
                                            >
                                                <LogOut className="h-4 w-4" />
                                                Logout
                                            </Link>
                                        </div>
                                    )}
                                </div>
                            ) : (
                                <div className="flex items-center gap-3">
                                    <Link
                                        href="/login"
                                        className="text-gray-700 dark:text-gray-200 hover:text-indigo-600 dark:hover:text-indigo-400 font-medium px-4 py-2 rounded-xl hover:bg-gray-50 dark:hover:bg-gray-700 transition-all duration-300"
                                    >
                                        Login
                                    </Link>
                                    <Link
                                        href="/register"
                                        className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-medium px-6 py-2 rounded-xl hover:shadow-lg hover:scale-105 transition-all duration-300"
                                    >
                                        Register
                                    </Link>
                                </div>
                            )}
                        </nav>

                        {/* Mobile Menu Button */}
                        <button
                            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                            className="md:hidden p-2 rounded-lg text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors duration-300"
                        >
                            {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
                        </button>
                    </div>

                    {/* Mobile Navigation */}
                    {mobileMenuOpen && (
                        <div className="md:hidden border-t border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 py-4">
                            <nav className="flex flex-col space-y-4 px-2">
                                <Link
                                    href="/courses"
                                    className="text-gray-700 dark:text-gray-200 hover:text-indigo-600 dark:hover:text-indigo-400 font-medium py-2 transition-colors duration-300"
                                    onClick={() => setMobileMenuOpen(false)}
                                >
                                    Courses
                                </Link>
                                <Link
                                    href="/contact"
                                    className="text-gray-700 dark:text-gray-200 hover:text-indigo-600 dark:hover:text-indigo-400 font-medium py-2 transition-colors duration-300"
                                    onClick={() => setMobileMenuOpen(false)}
                                >
                                    Contact
                                </Link>

                                {/* Mobile Cart */}
                                <div className="border-t border-gray-200 dark:border-gray-700 pt-4">
                                    <button
                                        onClick={() => {
                                            setCartOpen(!cartOpen);
                                            setMobileMenuOpen(false);
                                        }}
                                        className="flex items-center gap-3 text-gray-700 dark:text-gray-200 hover:text-indigo-600 dark:hover:text-indigo-400 font-medium py-2 transition-colors duration-300 w-full"
                                    >
                                        <ShoppingCart className="h-4 w-4" />
                                        Cart ({cartCount})
                                    </button>
                                </div>

                                {auth.user ? (
                                    <>
                                        <div className="border-t border-gray-200 dark:border-gray-700 pt-4 space-y-2">
                                            <Link
                                                href="/profile"
                                                className="flex items-center gap-3 text-gray-700 dark:text-gray-200 hover:text-indigo-600 dark:hover:text-indigo-400 font-medium py-2 transition-colors duration-300"
                                                onClick={() => setMobileMenuOpen(false)}
                                            >
                                                <UserCircle className="h-4 w-4" />
                                                My Profile
                                            </Link>
                                            <Link
                                                href="/my-courses"
                                                className="flex items-center gap-3 text-gray-700 dark:text-gray-200 hover:text-indigo-600 dark:hover:text-indigo-400 font-medium py-2 transition-colors duration-300"
                                                onClick={() => setMobileMenuOpen(false)}
                                            >
                                                <BookOpen className="h-4 w-4" />
                                                My Courses
                                            </Link>
                                            <Link
                                                href="/wishlist"
                                                className="flex items-center gap-3 text-gray-700 dark:text-gray-200 hover:text-indigo-600 dark:hover:text-indigo-400 font-medium py-2 transition-colors duration-300"
                                                onClick={() => setMobileMenuOpen(false)}
                                            >
                                                <Heart className="h-4 w-4" />
                                                Wishlist
                                            </Link>
                                            <Link
                                                href="/settings"
                                                className="flex items-center gap-3 text-gray-700 dark:text-gray-200 hover:text-indigo-600 dark:hover:text-indigo-400 font-medium py-2 transition-colors duration-300"
                                                onClick={() => setMobileMenuOpen(false)}
                                            >
                                                <Settings className="h-4 w-4" />
                                                Settings
                                            </Link>
                                        </div>
                                        <Link
                                            href="#"
                                            onClick={() => {
                                                Inertia.post("/logout");
                                                setMobileMenuOpen(false);
                                            }}
                                            className="flex items-center gap-3 text-gray-700 dark:text-gray-200 hover:text-indigo-600 dark:hover:text-indigo-400 font-medium py-2 transition-colors duration-300"
                                        >
                                            <LogOut className="h-4 w-4" />
                                            Logout
                                        </Link>
                                    </>
                                ) : (
                                    <div className="flex flex-col gap-2 pt-4 border-t border-gray-200 dark:border-gray-700">
                                        <Link
                                            href="/login"
                                            className="text-gray-700 dark:text-gray-200 hover:text-indigo-600 dark:hover:text-indigo-400 font-medium py-2 transition-colors duration-300"
                                            onClick={() => setMobileMenuOpen(false)}
                                        >
                                            Login
                                        </Link>
                                        <Link
                                            href="/register"
                                            className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-medium px-4 py-2 rounded-xl text-center transition-all duration-300"
                                            onClick={() => setMobileMenuOpen(false)}
                                        >
                                            Register
                                        </Link>
                                    </div>
                                )}
                            </nav>
                        </div>
                    )}
                </div>
            </header>

            {/* Page Content */}
            <main className="flex-1">
                {children}
            </main>

            {/* Footer */}
            <footer className="bg-white dark:bg-gray-800 border-t border-gray-200 dark:border-gray-700 py-12">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                        {/* Brand */}
                        <div className="md:col-span-2">
                            <div className="flex items-center gap-3 mb-4">
                                <div className="bg-gradient-to-r from-indigo-600 to-purple-600 p-2 rounded-xl">
                                    <BookOpen className="h-6 w-6 text-white" />
                                </div>
                                <h3 className="text-xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
                                    Sunsoid Language Academy
                                </h3>
                            </div>
                            <p className="text-gray-600 dark:text-gray-300 mb-6 max-w-md">
                                Master Japanese and international languages with expert guidance. Prepare for exams, achieve your visa goals, and unlock new opportunities.
                            </p>
                            <div className="flex gap-4">
                                <a href="#" className="text-gray-400 hover:text-indigo-600 transition-colors duration-300">
                                    <Mail className="h-5 w-5" />
                                </a>
                                <a href="#" className="text-gray-400 hover:text-indigo-600 transition-colors duration-300">
                                    <Phone className="h-5 w-5" />
                                </a>
                            </div>
                        </div>

                        {/* Quick Links */}
                        <div>
                            <h4 className="font-semibold text-gray-900 dark:text-white mb-4">Quick Links</h4>
                            <ul className="space-y-2">
                                <li><Link href="/courses" className="text-gray-600 dark:text-gray-300 hover:text-indigo-600 transition-colors duration-300">Courses</Link></li>
                                <li><Link href="/contact" className="text-gray-600 dark:text-gray-300 hover:text-indigo-600 transition-colors duration-300">Contact</Link></li>
                            </ul>
                        </div>

                        {/* Support */}
                        <div>
                            <h4 className="font-semibold text-gray-900 dark:text-white mb-4">Support</h4>
                            <ul className="space-y-2">
                                <li><a href="#" className="text-gray-600 dark:text-gray-300 hover:text-indigo-600 transition-colors duration-300">Help Center</a></li>
                                <li><a href="#" className="text-gray-600 dark:text-gray-300 hover:text-indigo-600 transition-colors duration-300">Privacy Policy</a></li>
                            </ul>
                        </div>
                    </div>

                    <div className="border-t border-gray-200 dark:border-gray-700 mt-8 pt-8 text-center">
                        <p className="text-gray-500 dark:text-gray-400">
                            © {new Date().getFullYear()} Sunsoid Language Academy. All rights reserved.
                        </p>
                    </div>
                </div>
            </footer>
        </div>
    );
}
