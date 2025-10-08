import AdminLayout from '@/Layouts/AdminLayout';
import {
    Search,
    Filter,
    Eye,
    Reply,
    Trash2,
    MoreHorizontal,
    MessageSquare,
    Mail,
    Calendar,
    User,
    Phone,
    CheckCircle,
    Clock,
    AlertCircle
} from 'lucide-react';
import { useState } from 'react';

export default function Contacts({ contacts }) {
    const [searchTerm, setSearchTerm] = useState('');
    const [filterStatus, setFilterStatus] = useState('all');

    const filteredContacts = contacts.filter(contact => {
        const matchesSearch = contact.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                             contact.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
                             contact.subject.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesStatus = filterStatus === 'all' || contact.status === filterStatus;
        return matchesSearch && matchesStatus;
    });

    const getStatusColor = (status) => {
        switch (status) {
            case 'new': return 'bg-blue-100 text-blue-800';
            case 'in_progress': return 'bg-yellow-100 text-yellow-800';
            case 'resolved': return 'bg-green-100 text-green-800';
            case 'closed': return 'bg-gray-100 text-gray-800';
            default: return 'bg-gray-100 text-gray-800';
        }
    };

    const getStatusIcon = (status) => {
        switch (status) {
            case 'new': return AlertCircle;
            case 'in_progress': return Clock;
            case 'resolved': return CheckCircle;
            case 'closed': return MessageSquare;
            default: return MessageSquare;
        }
    };

    const getPriorityColor = (priority) => {
        switch (priority) {
            case 'high': return 'bg-red-100 text-red-800';
            case 'medium': return 'bg-yellow-100 text-yellow-800';
            case 'low': return 'bg-green-100 text-green-800';
            default: return 'bg-gray-100 text-gray-800';
        }
    };

    return (
        <AdminLayout>
            <div className="space-y-8">
                {/* Header */}
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
                    <div>
                        <h1 className="text-3xl font-bold text-slate-900">Contact Messages</h1>
                        <p className="text-slate-600 mt-1">Manage customer inquiries and support requests.</p>
                    </div>
                    <div className="mt-4 sm:mt-0 flex space-x-3">
                        <button className="px-4 py-2 bg-white border border-slate-200 rounded-lg text-slate-700 hover:bg-slate-50 transition-colors">
                            Export Messages
                        </button>
                    </div>
                </div>

                {/* Stats Cards */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                    <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm font-medium text-slate-600">Total Messages</p>
                                <p className="text-2xl font-bold text-slate-900">{contacts.length}</p>
                            </div>
                            <div className="p-3 bg-blue-50 rounded-xl">
                                <MessageSquare className="w-6 h-6 text-blue-600" />
                            </div>
                        </div>
                    </div>
                    <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm font-medium text-slate-600">New Messages</p>
                                <p className="text-2xl font-bold text-slate-900">
                                    {contacts.filter(c => c.status === 'new').length}
                                </p>
                            </div>
                            <div className="p-3 bg-red-50 rounded-xl">
                                <AlertCircle className="w-6 h-6 text-red-600" />
                            </div>
                        </div>
                    </div>
                    <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm font-medium text-slate-600">In Progress</p>
                                <p className="text-2xl font-bold text-slate-900">
                                    {contacts.filter(c => c.status === 'in_progress').length}
                                </p>
                            </div>
                            <div className="p-3 bg-yellow-50 rounded-xl">
                                <Clock className="w-6 h-6 text-yellow-600" />
                            </div>
                        </div>
                    </div>
                    <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm font-medium text-slate-600">Resolved</p>
                                <p className="text-2xl font-bold text-slate-900">
                                    {contacts.filter(c => c.status === 'resolved').length}
                                </p>
                            </div>
                            <div className="p-3 bg-green-50 rounded-xl">
                                <CheckCircle className="w-6 h-6 text-green-600" />
                            </div>
                        </div>
                    </div>
                </div>

                {/* Filters and Search */}
                <div className="bg-white rounded-xl shadow-sm border border-slate-200">
                    <div className="p-6 border-b border-slate-200">
                        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between space-y-4 sm:space-y-0">
                            <div className="flex items-center space-x-4">
                                <div className="relative">
                                    <Search className="w-5 h-5 absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400" />
                                    <input
                                        type="text"
                                        placeholder="Search messages..."
                                        value={searchTerm}
                                        onChange={(e) => setSearchTerm(e.target.value)}
                                        className="pl-10 pr-4 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                    />
                                </div>
                                <select
                                    value={filterStatus}
                                    onChange={(e) => setFilterStatus(e.target.value)}
                                    className="px-3 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                >
                                    <option value="all">All Status</option>
                                    <option value="new">New</option>
                                    <option value="in_progress">In Progress</option>
                                    <option value="resolved">Resolved</option>
                                    <option value="closed">Closed</option>
                                </select>
                            </div>
                        </div>
                    </div>

                    {/* Messages List */}
                    <div className="divide-y divide-slate-200">
                        {filteredContacts.map((contact) => {
                            const StatusIcon = getStatusIcon(contact.status);
                            return (
                                <div key={contact.id} className="p-6 hover:bg-slate-50 transition-colors">
                                    <div className="flex items-start justify-between">
                                        <div className="flex items-start space-x-4 flex-1">
                                            <div className="h-10 w-10 flex-shrink-0">
                                                <div className="h-10 w-10 rounded-full bg-gradient-to-br from-blue-500 to-indigo-500 flex items-center justify-center text-white font-medium">
                                                    {contact.name.charAt(0).toUpperCase()}
                                                </div>
                                            </div>
                                            <div className="flex-1 min-w-0">
                                                <div className="flex items-center justify-between mb-2">
                                                    <div className="flex items-center space-x-3">
                                                        <h3 className="text-sm font-medium text-slate-900">
                                                            {contact.name}
                                                        </h3>
                                                        <span className={`inline-flex items-center px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(contact.status)}`}>
                                                            <StatusIcon className="w-3 h-3 mr-1" />
                                                            {contact.status.replace('_', ' ')}
                                                        </span>
                                                        <span className={`inline-flex px-2 py-1 text-xs font-medium rounded-full ${getPriorityColor(contact.priority)}`}>
                                                            {contact.priority}
                                                        </span>
                                                    </div>
                                                    <span className="text-xs text-slate-500">
                                                        {contact.created_at}
                                                    </span>
                                                </div>
                                                <div className="mb-2">
                                                    <h4 className="text-sm font-medium text-slate-900 mb-1">
                                                        {contact.subject}
                                                    </h4>
                                                    <p className="text-sm text-slate-600 line-clamp-2">
                                                        {contact.message}
                                                    </p>
                                                </div>
                                                <div className="flex items-center space-x-4 text-xs text-slate-500">
                                                    <span className="flex items-center">
                                                        <Mail className="w-3 h-3 mr-1" />
                                                        {contact.email}
                                                    </span>
                                                    {contact.phone && (
                                                        <span className="flex items-center">
                                                            <Phone className="w-3 h-3 mr-1" />
                                                            {contact.phone}
                                                        </span>
                                                    )}
                                                </div>
                                            </div>
                                        </div>
                                        <div className="flex items-center space-x-2 ml-4">
                                            <button className="p-1 text-slate-400 hover:text-slate-600">
                                                <Eye className="w-4 h-4" />
                                            </button>
                                            <button className="p-1 text-slate-400 hover:text-blue-600">
                                                <Reply className="w-4 h-4" />
                                            </button>
                                            <button className="p-1 text-slate-400 hover:text-red-600">
                                                <Trash2 className="w-4 h-4" />
                                            </button>
                                            <button className="p-1 text-slate-400 hover:text-slate-600">
                                                <MoreHorizontal className="w-4 h-4" />
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </div>
        </AdminLayout>
    );
}
