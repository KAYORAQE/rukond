<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Testimonial extends Model
{
    use HasFactory;

    protected $fillable = [
        'author', 'city', 'text', 'avatar', 'sort', 'position', 'order', 'is_active'
    ];

    // DB column is `text`; use it directly.

}
