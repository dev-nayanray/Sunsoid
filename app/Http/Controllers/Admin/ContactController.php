<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Contact;
use Inertia\Inertia;

class ContactController extends Controller
{
    public function index()
    {
        $contacts = Contact::latest()->get()->map(function ($contact) {
            return [
                'id' => $contact->id,
                'name' => $contact->name,
                'email' => $contact->email,
                'phone' => $contact->phone,
                'subject' => $contact->subject,
                'message' => $contact->message,
                'status' => $contact->status ?? 'new',
                'priority' => $contact->priority ?? 'medium',
                'created_at' => $contact->created_at->format('M d, Y H:i')
            ];
        });

        return Inertia::render('Admin/Contacts', [
            'contacts' => $contacts,
        ]);
    }
}
