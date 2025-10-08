import AppLayout from '@/Layouts/AppLayout';
import { usePage } from '@inertiajs/react';

export default function Show() {
    const { order } = usePage().props;

    return (
        <AppLayout>
            <div className="max-w-4xl mx-auto px-6 py-12">
                <h1 className="text-2xl font-bold mb-4">Order Confirmation</h1>
                <p className="mb-6">Order #{order.id} - Status: <span className="font-semibold">{order.status}</span></p>

                <div className="space-y-4">
                    {order.items.map(item => (
                        <div key={item.id} className="p-4 bg-white shadow rounded-lg">
                            <h3 className="font-semibold">{item.course.title}</h3>
                            <p>${item.price} x {item.quantity}</p>
                        </div>
                    ))}
                </div>

                <div className="text-right mt-6 text-xl font-bold">
                    Total: ${order.total}
                </div>
            </div>
        </AppLayout>
    );
}
