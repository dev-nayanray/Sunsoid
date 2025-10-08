import AppLayout from '@/Layouts/AppLayout';
import { CheckCircle } from 'lucide-react';

export default function Success() {
    return (
        <AppLayout>
            <div className="max-w-2xl mx-auto text-center py-20">
                <CheckCircle size={60} className="mx-auto text-green-600 mb-6" />
                <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
                    Order Placed Successfully 🎉
                </h1>
                <p className="mt-4 text-gray-600 dark:text-gray-300">
                    Thank you for your order. You’ll receive a confirmation email soon.
                </p>
            </div>
        </AppLayout>
    );
}
