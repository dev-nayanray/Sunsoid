import Checkbox from '@/Components/Checkbox';
import InputError from '@/Components/InputError';
import InputLabel from '@/Components/InputLabel';
import PrimaryButton from '@/Components/PrimaryButton';
import TextInput from '@/Components/TextInput';
import GuestLayout from '@/Layouts/GuestLayout';
import { Head, Link, useForm } from '@inertiajs/react';
import { Mail, Lock, Eye, EyeOff, Shield, CheckCircle, ArrowRight, Sparkles } from 'lucide-react';
import { useState } from 'react';

export default function Login({ status, canResetPassword }) {
    const { data, setData, post, processing, errors, reset } = useForm({
        email: '',
        password: '',
        remember: false,
    });

    const [showPassword, setShowPassword] = useState(false);

    const submit = (e) => {
        e.preventDefault();
        post(route('login'), {
            onFinish: () => reset('password'),
        });
    };

    return (
        <div className="min-h-screen relative overflow-hidden bg-slate-50">
            {/* Professional Background */}
            <div className="absolute inset-0">
                {/* Main gradient background */}
                <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-blue-900 to-indigo-900"></div>

                {/* Professional grid pattern */}
                <div className="absolute inset-0 opacity-10">
                    <div className="absolute inset-0" style={{
                        backgroundImage: `radial-gradient(circle at 1px 1px, rgba(255,255,255,0.3) 1px, transparent 0)`,
                        backgroundSize: '40px 40px'
                    }}></div>
                </div>

                {/* Floating elements */}
                <div className="absolute top-20 left-20 w-72 h-72 bg-blue-500/10 rounded-full blur-3xl animate-pulse"></div>
                <div className="absolute bottom-20 right-20 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
                <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gradient-to-r from-blue-600/5 to-purple-600/5 rounded-full blur-3xl"></div>
            </div>

            {/* Content */}
            <div className="relative min-h-screen flex items-center justify-center px-4 py-12">
                <div className="w-full max-w-7xl mx-auto">
                    <div className="grid lg:grid-cols-2 gap-16 items-center">
                        {/* Left side - Professional Branding */}
                        <div className="text-white space-y-8">
                            {/* Brand Header */}
                            <div className="flex items-center space-x-4">
                                <div className="relative">
                                    <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-2xl flex items-center justify-center shadow-2xl">
                                        <Shield className="w-8 h-8 text-white" />
                                    </div>
                                    <div className="absolute -top-1 -right-1 w-6 h-6 bg-green-400 rounded-full flex items-center justify-center">
                                        <CheckCircle className="w-4 h-4 text-white" />
                                    </div>
                                </div>
                                <div>
                                    <h1 className="text-3xl font-bold bg-gradient-to-r from-white to-blue-200 bg-clip-text text-transparent">
                                        Ailio Secure
                                    </h1>
                                    <p className="text-blue-200 text-sm font-medium">Professional Authentication</p>
                                </div>
                            </div>

                            {/* Main Heading */}
                            <div className="space-y-4">
                                <h2 className="text-5xl lg:text-6xl font-bold leading-tight">
                                    <span className="block">Welcome to</span>
                                    <span className="block bg-gradient-to-r from-blue-400 via-purple-400 to-indigo-400 bg-clip-text text-transparent">
                                        Enterprise Security
                                    </span>
                                </h2>
                                <p className="text-xl text-slate-300 leading-relaxed max-w-lg">
                                    Access your professional dashboard with enterprise-grade security and seamless authentication experience.
                                </p>
                            </div>

                            {/* Professional Features */}
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <div className="flex items-start space-x-3 p-4 bg-white/5 rounded-xl backdrop-blur-sm border border-white/10">
                                    <div className="w-8 h-8 bg-green-500/20 rounded-lg flex items-center justify-center flex-shrink-0">
                                        <CheckCircle className="w-5 h-5 text-green-400" />
                                    </div>
                                    <div>
                                        <h3 className="text-white font-semibold text-sm">Bank-Grade Security</h3>
                                        <p className="text-slate-400 text-xs">256-bit encryption & multi-factor auth</p>
                                    </div>
                                </div>

                                <div className="flex items-start space-x-3 p-4 bg-white/5 rounded-xl backdrop-blur-sm border border-white/10">
                                    <div className="w-8 h-8 bg-blue-500/20 rounded-lg flex items-center justify-center flex-shrink-0">
                                        <Sparkles className="w-5 h-5 text-blue-400" />
                                    </div>
                                    <div>
                                        <h3 className="text-white font-semibold text-sm">Premium Experience</h3>
                                        <p className="text-slate-400 text-xs">Lightning-fast performance & UX</p>
                                    </div>
                                </div>

                                <div className="flex items-start space-x-3 p-4 bg-white/5 rounded-xl backdrop-blur-sm border border-white/10">
                                    <div className="w-8 h-8 bg-purple-500/20 rounded-lg flex items-center justify-center flex-shrink-0">
                                        <Shield className="w-5 h-5 text-purple-400" />
                                    </div>
                                    <div>
                                        <h3 className="text-white font-semibold text-sm">24/7 Protection</h3>
                                        <p className="text-slate-400 text-xs">Continuous monitoring & support</p>
                                    </div>
                                </div>

                                <div className="flex items-start space-x-3 p-4 bg-white/5 rounded-xl backdrop-blur-sm border border-white/10">
                                    <div className="w-8 h-8 bg-indigo-500/20 rounded-lg flex items-center justify-center flex-shrink-0">
                                        <ArrowRight className="w-5 h-5 text-indigo-400" />
                                    </div>
                                    <div>
                                        <h3 className="text-white font-semibold text-sm">Seamless Access</h3>
                                        <p className="text-slate-400 text-xs">Single sign-on & auto-login</p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Right side - Professional Login Form */}
                        <div className="w-full max-w-md mx-auto">
                            <div className="relative">
                                {/* Glow effect behind form */}
                                <div className="absolute -inset-1 bg-gradient-to-r from-blue-600 to-purple-600 rounded-3xl blur-lg opacity-20"></div>

                                {/* Main form card */}
                                <div className="relative bg-white/95 backdrop-blur-xl rounded-3xl shadow-2xl border border-white/20 overflow-hidden">
                                    {/* Form Header */}
                                    <div className="bg-gradient-to-r from-blue-600 to-indigo-600 p-8 text-center">
                                        <h3 className="text-2xl font-bold text-white mb-2">Professional Login</h3>
                                        <p className="text-blue-100">Secure access to your enterprise account</p>
                                    </div>

                                    {/* Form Content */}
                                    <div className="p-8">
                                        {status && (
                                            <div className="mb-6 flex items-center space-x-3 p-4 bg-green-50 border border-green-200 rounded-xl">
                                                <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0" />
                                                <p className="text-green-800 text-sm font-medium">{status}</p>
                                            </div>
                                        )}

                                        <form onSubmit={submit} className="space-y-6">
                                            {/* Email Field */}
                                            <div>
                                                <InputLabel
                                                    htmlFor="email"
                                                    value="Professional Email"
                                                    className="text-slate-700 font-semibold mb-2 block"
                                                />
                                                <div className="relative">
                                                    <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
                                                    <TextInput
                                                        id="email"
                                                        type="email"
                                                        name="email"
                                                        value={data.email}
                                                        className="w-full rounded-xl border-slate-200 pl-12 pr-4 py-3.5 text-slate-700 placeholder-slate-400 focus:border-blue-500 focus:ring-blue-500 bg-slate-50/50 backdrop-blur-sm transition-all"
                                                        autoComplete="username"
                                                        isFocused={true}
                                                        onChange={(e) =>
                                                            setData('email', e.target.value)
                                                        }
                                                    />
                                                </div>
                                                <InputError message={errors.email} className="mt-2 text-red-600" />
                                            </div>

                                            {/* Password Field */}
                                            <div>
                                                <InputLabel
                                                    htmlFor="password"
                                                    value="Secure Password"
                                                    className="text-slate-700 font-semibold mb-2 block"
                                                />
                                                <div className="relative">
                                                    <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
                                                    <TextInput
                                                        id="password"
                                                        type={showPassword ? 'text' : 'password'}
                                                        name="password"
                                                        value={data.password}
                                                        className="w-full rounded-xl border-slate-200 pl-12 pr-12 py-3.5 text-slate-700 placeholder-slate-400 focus:border-blue-500 focus:ring-blue-500 bg-slate-50/50 backdrop-blur-sm transition-all"
                                                        autoComplete="current-password"
                                                        onChange={(e) =>
                                                            setData('password', e.target.value)
                                                        }
                                                    />
                                                    <button
                                                        type="button"
                                                        className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 transition-colors"
                                                        onClick={() => setShowPassword(!showPassword)}
                                                    >
                                                        {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                                                    </button>
                                                </div>
                                                <InputError message={errors.password} className="mt-2 text-red-600" />
                                            </div>

                                            {/* Remember Me & Forgot Password */}
                                            <div className="flex items-center justify-between">
                                                <label className="flex items-center text-sm text-slate-600">
                                                    <Checkbox
                                                        name="remember"
                                                        checked={data.remember}
                                                        onChange={(e) =>
                                                            setData('remember', e.target.checked)
                                                        }
                                                    />
                                                    <span className="ms-3 font-medium">Keep me signed in</span>
                                                </label>

                                                {canResetPassword && (
                                                    <Link
                                                        href={route('password.request')}
                                                        className="text-sm text-blue-600 hover:text-blue-800 font-medium transition-colors"
                                                    >
                                                        Reset password
                                                    </Link>
                                                )}
                                            </div>

                                            {/* Submit Button */}
                                            <PrimaryButton
                                                className="w-full rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 px-6 py-4 font-bold text-white transition-all hover:from-blue-700 hover:to-indigo-700 hover:shadow-lg hover:shadow-blue-500/25 focus:ring-4 focus:ring-blue-500/50 transform hover:scale-[1.02] active:scale-[0.98]"
                                                disabled={processing}
                                            >
                                                <span className="flex items-center justify-center space-x-2">
                                                    <span>{processing ? 'Authenticating...' : 'Access Dashboard'}</span>
                                                    <ArrowRight className="w-4 h-4" />
                                                </span>
                                            </PrimaryButton>

                                            {/* Professional signup link */}
                                            <div className="text-center pt-4 border-t border-slate-200">
                                                <p className="text-slate-600">
                                                    New to Ailio Secure?{' '}
                                                    <Link
                                                        href={route('register')}
                                                        className="font-bold text-blue-600 hover:text-blue-800 transition-colors"
                                                    >
                                                        Request enterprise access
                                                    </Link>
                                                </p>
                                            </div>
                                        </form>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
