<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Factories\HasFactory;

class Testimonial extends Model
{
    use HasFactory;

    /**
     * The attributes that are mass assignable.
     *
     * @var array<int, string>
     */
    protected $fillable = [
        'name',
        'designation',
        'message',
        'image',
        'rating',
        'is_approved',
        'course_id'
    ];

    /**
     * The attributes that should be cast.
     *
     * @var array<string, string>
     */
    protected $casts = [
        'is_approved' => 'boolean',
        'rating' => 'integer',
    ];

    /**
     * Get the avatar URL for the testimonial.
     * Maps the 'image' database field to 'avatar' expected by frontend.
     */
    public function getAvatarAttribute()
    {
        return $this->image ?? 'https://ui-avatars.com/api/?name=' . urlencode($this->name) . '&color=7F9CF5&background=EBF4FF&size=200';
    }

    /**
     * Get the position for the testimonial.
     * Maps the 'designation' database field to 'position' expected by frontend.
     */
    public function getPositionAttribute()
    {
        return $this->designation;
    }

    /**
     * Get the feedback for the testimonial.
     * Maps the 'message' database field to 'feedback' expected by frontend.
     */
    public function getFeedbackAttribute()
    {
        return $this->message;
    }

    /**
     * Scope to get only approved testimonials.
     */
    public function scopeApproved($query)
    {
        return $query->where('is_approved', true);
    }

    /**
     * Scope to get testimonials with high ratings.
     */
    public function scopeHighRated($query, $minRating = 4)
    {
        return $query->where('rating', '>=', $minRating);
    }

    /**
     * Get the initials for the avatar fallback.
     */
    public function getInitialsAttribute()
    {
        $names = explode(' ', $this->name);
        $initials = '';
        foreach ($names as $name) {
            $initials .= strtoupper(substr($name, 0, 1));
        }
        return substr($initials, 0, 2);
    }
}
