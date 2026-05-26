<?php

namespace App\Http\Middleware;

use Illuminate\Foundation\Http\Middleware\VerifyCsrfToken as Middleware;

class VerifyCsrfToken extends Middleware
{
    /**
     * The URIs that should be excluded from CSRF verification.
     *
     * @var array<int, string>
     */
    protected $except = [
        // Exempt API wishlist endpoints to avoid CSRF 419 during AJAX dev/testing.
        // IMPORTANT: This relaxes CSRF protection for these routes. Remove or secure in production.
        'api/wishlist',
        'api/wishlist/*',
    ];
}
