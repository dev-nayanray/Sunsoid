<?php

namespace Database\Factories;

use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends \Illuminate\Database\Eloquent\Factories\Factory<\App\Models\Testimonial>
 */
class TestimonialFactory extends Factory
{
    protected $model = \App\Models\Testimonial::class;

    public function definition(): array
    {
        return [
            'name' => $this->faker->name(),
            'designation' => $this->faker->jobTitle(),
            'message' => $this->faker->paragraph(2),
            'image' => null, // We'll use the avatar accessor for fallback avatars
            'rating' => $this->faker->numberBetween(3, 5), // Mostly positive ratings
            'is_approved' => $this->faker->boolean(80), // 80% chance of being approved
        ];
    }
}
