import { useState, useEffect } from 'react';
import { Head, Link, router } from '@inertiajs/react';
import AdminLayout from '@/Layouts/AdminLayout';
import {
    Plus,
    Search,
    Filter,
    MoreHorizontal,
    Edit,
    Trash2,
    Eye,
    EyeOff,
    Star,
    Check,
    X,
    AlertCircle,
    CheckCircle,
    Clock
} from 'lucide-react';

export default function Testimonials({ testimonials, filters }) {
    const [searchTerm, setSearchTerm] = useState(filters?.search || '');
    const [statusFilter, setStatusFilter] = useState(filters?.status || 'all');
    const [ratingFilter, setRatingFilter] = useState(filters?.rating || 'all');
    const [selectedTestimonials, setSelectedTestimonials] = useState([]);
    const [showDeleteModal, setShowDeleteModal] = useState(false);
    const [testimonialToDelete, setTestimonialToDelete] = useState(null);

    // Handle search with debouncing
    useEffect(() => {
        const timer = setTimeout(() => {
            if (searchTerm !== filters?.search || statusFilter !== filters?.status || ratingFilter !== filters?.rating) {
                router.get('/admin/testimonials', {
                    search: searchTerm,
                    status: statusFilter,
                    rating: ratingFilter
                }, {
                    preserveState: true,
                    replace: true
                });
            }
        }, 500);

        return () => clearTimeout(timer);
    }, [searchTerm, statusFilter, ratingFilter]);

    const handleSelectAll = (checked) => {
        if (checked) {
            setSelectedTestimonials(testimonials.map(t => t.id));
        } else {
            setSelectedTestimonials([]);
        }
    };

    const handleSelectTestimonial = (id, checked) => {
        if (checked) {
            setSelectedTestimonials([...selectedTestimonials, id]);
        } else {
            setSelectedTestimonials(selectedTestimonials.filter(tId => tId !== id));
        }
    };

    const handleBulkAction = (action) => {
        if (selectedTestimonials.length === 0) return;

        if (action === 'approve') {
            router.post('/admin/testimonials/bulk-approve', {
                testimonial_ids: selectedTestimonials
            }, {
                preserveState: true,
                onSuccess: () => setSelectedTestimonials([])
            });
        } else if (action === 'reject') {
            router.post('/admin/testimonials/bulk-reject', {
                testimonial_ids: selectedTestimonials
            }, {
                preserveState: true,
                onSuccess: () => setSelectedTestimonials([])
            });
        } else if (action === 'delete') {
            router.post('/admin/testimonials/bulk-delete', {
                testimonial_ids: selectedTestimonials
            }, {
                preserveState: true,
                onSuccess: () => setSelectedTestimonials([])
            });
        }
    };

    const handleDelete = (testimonial) => {
        setTestimonialToDelete(testimonial);
        setShowDeleteModal(true);
    };

    const confirmDelete = () => {
        if (testimonialToDelete) {
            router.delete(`/admin/testimonials/${testimonialToDelete.id}`, {
                preserveState: true,
                onSuccess: () => {
                    setShowDeleteModal(false);
                    setTestimonialToDelete(null);
                }
            });
        }
    };

    const toggleApproval = (testimonial) => {
        router.post(`/admin/testimonials/${testimonial.id}/toggle-approval`, {}, {
            preserveState: true
        });
    };

    const getStatusBadge = (testimonial) => {
        if (testimonial.is_approved) {
            return (
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                    <CheckCircle className="w-3 h-3 mr-1" />
                    Approved
                </span>
            );
        } else {
            return (
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-yellow-100 text-yellow-800">
                    <Clock className="w-3 h-3 mr-1" />
                    Pending
                </span>
            );
        }
    };

    const getRatingStars = (rating) => {
        return (
            <div className="flex items-center">
                {[1, 2, 3, 4, 5].map((star) => (
                    <Star
                        key={star}
                        className={`w-4 h-4 ${star <= rating ? 'text-yellow-400 fill-current' : 'text-gray-300'}`}
                    />
                ))}
                <span className="ml-1 text-sm text-gray-600">({rating})</span>
            </div>
        );
    };

    return (
        <AdminLayout>
            <Head title="Testimonials Management" />

            <div className="space-y-6">
                {/* Header */}
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
                    <div>
                        <h1 className="text-2xl font-bold text-gray-900">Testimonials</h1>
                        <p className="text-gray-600 mt-1">Manage customer testimonials and reviews</p>
                    </div>
                    <div className="mt-4 sm:mt-0">
                        <Link
                            href="/admin/testimonials/create"
                            className="inline-flex items-center px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors"
                        >
                            <Plus className="w-4 h-4 mr-2" />
                            Add Testimonial
                        </Link>
                    </div>
                </div>

                {/* Stats Cards */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm font-medium text-gray-600">Total</p>
                                <p className="text-2xl font-bold text-gray-900">{testimonials.length}</p>
                            </div>
                            <div className="p-3 bg-blue-100 rounded-lg">
                                <Star className="w-6 h-6 text-blue-600" />
                            </div>
                        </div>
                    </div>
                    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm font-medium text-gray-600">Approved</p>
                                <p className="text-2xl font-bold text-green-600">
                                    {testimonials.filter(t => t.is_approved).length}
                                </p>
                            </div>
                            <div className="p-3 bg-green-100 rounded-lg">
                                <CheckCircle className="w-6 h-6 text-green-600" />
                            </div>
                        </div>
                    </div>
                    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm font-medium text-gray-600">Pending</p>
                                <p className="text-2xl font-bold text-yellow-600">
                                    {testimonials.filter(t => !t.is_approved).length}
                                </p>
                            </div>
                            <div className="p-3 bg-yellow-100 rounded-lg">
                                <Clock className="w-6 h-6 text-yellow-600" />
                            </div>
                        </div>
                    </div>
                    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm font-medium text-gray-600">Avg Rating</p>
                                <p className="text-2xl font-bold text-purple-600">
                                    {(testimonials.reduce((acc, t) => acc + (t.rating || 0), 0) / testimonials.length || 0).toFixed(1)}
                                </p>
                            </div>
                            <div className="p-3 bg-purple-100 rounded-lg">
                                <Star className="w-6 h-6 text-purple-600" />
                            </div>
                        </div>
                    </div>
                </div>

                {/* Filters and Search */}
                <div className="bg-white rounded-lg shadow-sm border border-gray-200">
                    <div className="p-6 border-b border-gray-200">
                        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between space-y-4 sm:space-y-0">
                            <div className="flex flex-col sm:flex-row sm:items-center space-y-4 sm:space-y-0 sm:space-x-4">
                                {/* Search */}
                                <div className="relative">
                                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                                    <input
                                        type="text"
                                        placeholder="Search testimonials..."
                                        value={searchTerm}
                                        onChange={(e) => setSearchTerm(e.target.value)}
                                        className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                                    />
                                </div>

                                {/* Status Filter */}
                                <select
                                    value={statusFilter}
                                    onChange={(e) => setStatusFilter(e.target.value)}
                                    className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                                >
                                    <option value="all">All Status</option>
                                    <option value="approved">Approved</option>
                                    <option value="pending">Pending</option>
                                </select>

                                {/* Rating Filter */}
                                <select
                                    value={ratingFilter}
                                    onChange={(e) => setRatingFilter(e.target.value)}
                                    className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                                >
                                    <option value="all">All Ratings</option>
                                    <option value="5">5 Stars</option>
                                    <option value="4">4+ Stars</option>
                                    <option value="3">3+ Stars</option>
                                </select>
                            </div>

                            {/* Bulk Actions */}
                            {selectedTestimonials.length > 0 && (
                                <div className="flex items-center space-x-2">
                                    <span className="text-sm text-gray-600">
                                        {selectedTestimonials.length} selected
                                    </span>
                                    <button
                                        onClick={() => handleBulkAction('approve')}
                                        className="px-3 py-1 bg-green-600 text-white text-sm rounded hover:bg-green-700 transition-colors"
                                    >
                                        Approve
                                    </button>
                                    <button
                                        onClick={() => handleBulkAction('reject')}
                                        className="px-3 py-1 bg-red-600 text-white text-sm rounded hover:bg-red-700 transition-colors"
                                    >
                                        Reject
                                    </button>
                                    <button
                                        onClick={() => handleBulkAction('delete')}
                                        className="px-3 py-1 bg-gray-600 text-white text-sm rounded hover:bg-gray-700 transition-colors"
                                    >
                                        Delete
                                    </button>
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Testimonials Table */}
                    <div className="overflow-x-auto">
                        <table className="min-w-full divide-y divide-gray-200">
                            <thead className="bg-gray-50">
                                <tr>
                                    <th className="px-6 py-3 text-left">
                                        <input
                                            type="checkbox"
                                            checked={selectedTestimonials.length === testimonials.length}
                                            onChange={(e) => handleSelectAll(e.target.checked)}
                                            className="rounded border-gray-300 text-indigo-600 focus:ring-indigo-500"
                                        />
                                    </th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                        Customer
                                    </th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                        Testimonial
                                    </th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                        Rating
                                    </th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                        Status
                                    </th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                        Date
                                    </th>
                                    <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                                        Actions
                                    </th>
                                </tr>
                            </thead>
                            <tbody className="bg-white divide-y divide-gray-200">
                                {testimonials.map((testimonial) => (
                                    <tr key={testimonial.id} className="hover:bg-gray-50">
                                        <td className="px-6 py-4">
                                            <input
                                                type="checkbox"
                                                checked={selectedTestimonials.includes(testimonial.id)}
                                                onChange={(e) => handleSelectTestimonial(testimonial.id, e.target.checked)}
                                                className="rounded border-gray-300 text-indigo-600 focus:ring-indigo-500"
                                            />
                                        </td>
                                        <td className="px-6 py-4">
                                            <div className="flex items-center">
                                                <img
                                                    src={testimonial.avatar}
                                                    alt={testimonial.name}
                                                    className="w-10 h-10 rounded-full mr-3"
                                                />
                                                <div>
                                                    <div className="text-sm font-medium text-gray-900">
                                                        {testimonial.name}
                                                    </div>
                                                    <div className="text-sm text-gray-500">
                                                        {testimonial.position}
                                                    </div>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4">
                                            <div className="text-sm text-gray-900 max-w-xs truncate">
                                                "{testimonial.feedback}"
                                            </div>
                                        </td>
                                        <td className="px-6 py-4">
                                            {getRatingStars(testimonial.rating)}
                                        </td>
                                        <td className="px-6 py-4">
                                            {getStatusBadge(testimonial)}
                                        </td>
                                        <td className="px-6 py-4 text-sm text-gray-500">
                                            {new Date(testimonial.created_at).toLocaleDateString()}
                                        </td>
                                        <td className="px-6 py-4 text-right">
                                            <div className="flex items-center justify-end space-x-2">
                                                <button
                                                    onClick={() => toggleApproval(testimonial)}
                                                    className={`p-1 rounded ${
                                                        testimonial.is_approved
                                                            ? 'text-yellow-600 hover:text-yellow-800'
                                                            : 'text-green-600 hover:text-green-800'
                                                    }`}
                                                    title={testimonial.is_approved ? 'Unapprove' : 'Approve'}
                                                >
                                                    {testimonial.is_approved ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                                                </button>
                                                <Link
                                                    href={`/admin/testimonials/${testimonial.id}/edit`}
                                                    className="p-1 text-indigo-600 hover:text-indigo-800"
                                                    title="Edit"
                                                >
                                                    <Edit className="w-4 h-4" />
                                                </Link>
                                                <button
                                                    onClick={() => handleDelete(testimonial)}
                                                    className="p-1 text-red-600 hover:text-red-800"
                                                    title="Delete"
                                                >
                                                    <Trash2 className="w-4 h-4" />
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>

                    {testimonials.length === 0 && (
                        <div className="text-center py-12">
                            <Star className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                            <h3 className="text-lg font-medium text-gray-900 mb-2">No testimonials found</h3>
                            <p className="text-gray-500 mb-4">Get started by adding your first testimonial.</p>
                            <Link
                                href="/admin/testimonials/create"
                                className="inline-flex items-center px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors"
                            >
                                <Plus className="w-4 h-4 mr-2" />
                                Add Testimonial
                            </Link>
                        </div>
                    )}
                </div>
            </div>

            {/* Delete Confirmation Modal */}
            {showDeleteModal && testimonialToDelete && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
                    <div className="bg-white rounded-lg p-6 max-w-md w-full mx-4">
                        <div className="flex items-center mb-4">
                            <AlertCircle className="w-6 h-6 text-red-600 mr-3" />
                            <h3 className="text-lg font-semibold text-gray-900">Delete Testimonial</h3>
                        </div>
                        <p className="text-gray-600 mb-6">
                            Are you sure you want to delete the testimonial from{' '}
                            <span className="font-medium">{testimonialToDelete.name}</span>?
                            This action cannot be undone.
                        </p>
                        <div className="flex justify-end space-x-3">
                            <button
                                onClick={() => setShowDeleteModal(false)}
                                className="px-4 py-2 text-gray-600 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
                            >
                                Cancel
                            </button>
                            <button
                                onClick={confirmDelete}
                                className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
                            >
                                Delete
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </AdminLayout>
    );
}
