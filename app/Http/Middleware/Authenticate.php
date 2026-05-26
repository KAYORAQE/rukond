<?php

namespace App\Http\Middleware;

use Illuminate\Auth\Middleware\Authenticate as Middleware;
use Inertia\Inertia;
use Illuminate\Auth\AuthenticationException;
use Illuminate\Http\RedirectResponse;

class Authenticate extends Middleware
{
    /**
     * Get the path the user should be redirected to when they are not authenticated.
     *
     * @param  \Illuminate\Http\Request  $request
     * @return string|null
     */
    protected function redirectTo($request)
    {
        if (! $request->expectsJson()) {
            return route('login');
        }
    }

    /**
     * Handle unauthenticated requests — return an Inertia-aware response when needed.
     *
     * @param  \Illuminate\Http\Request  $request
     * @param  mixed  $exception  // can be AuthenticationException or array of guards
     * @return \Illuminate\Http\RedirectResponse|\Illuminate\Http\JsonResponse
     */
    protected function unauthenticated($request, $exception)
    {
        // If the request is an Inertia visit, instruct the client to navigate to the login page.
        if (method_exists($request, 'inertia') && $request->inertia()) {
            return Inertia::location(route('login'));
        }

        // If Laravel passed an array of guards, delegate to parent which expects an array.
        if (is_array($exception)) {
            return parent::unauthenticated($request, $exception);
        }

        // If an AuthenticationException instance was passed, rethrow it so normal exception
        // handling (including redirectTo) will occur.
        if ($exception instanceof AuthenticationException) {
            throw $exception;
        }

        // Fallback: call parent with empty guards.
        return parent::unauthenticated($request, []);
    }
}
