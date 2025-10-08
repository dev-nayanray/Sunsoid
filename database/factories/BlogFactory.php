<?php

namespace Database\Factories;

use Illuminate\Database\Eloquent\Factories\Factory;
use Illuminate\Support\Str;
use App\Models\Blog;

class BlogFactory extends Factory
{
    protected $model = Blog::class;

    public function definition(): array
    {
        $title = $this->faker->sentence(6);

        return [
            'title' => $title,
            'slug' => Str::slug($title) . '-' . $this->faker->unique()->numberBetween(1, 1000),
            'excerpt' => $this->faker->text(120),
            'content' => '<p>' . implode('</p><p>', $this->faker->paragraphs(5)) . '</p>',
            'image' => 'https://picsum.photos/800/400?random=' . $this->faker->numberBetween(1, 1000),
            'author' => $this->faker->name,
            'category' => $this->faker->randomElement(['JLPT', 'Business', 'Visa', 'Beginner']),
            'status' => 'published',
        ];
    }
}
