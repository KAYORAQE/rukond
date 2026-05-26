<?php

namespace App\Providers;

use Illuminate\Support\ServiceProvider;
use Inertia\Inertia;
use Illuminate\Support\Facades\Auth;

class AppServiceProvider extends ServiceProvider
{
    /**
     * Register any application services.
     *
     * @return void
     */
    public function register()
    {
        //
    }

    /**
     * Bootstrap any application services.
     *
     * @return void
     */
    public function boot()
    {
        // Share authenticated user with Inertia pages
        Inertia::share([
            'auth' => function () {
                $user = Auth::user();
                if (!$user) return null;
                return [
                    'user' => [
                        'id' => $user->id,
                        'name' => $user->name,
                    ],
                ];
            }
            ,
            // Share server-side breadcrumbs map so front-end can display global images
            'breadcrumbs' => function () {
                $path = storage_path('app/breadcrumbs.json');
                if (!file_exists($path)) return new \stdClass();
                try {
                    $raw = file_get_contents($path);
                    $data = json_decode($raw, true);
                    return is_array($data) ? $data : new \stdClass();
                } catch (\Exception $e) {
                    return new \stdClass();
                }
            }
        ]);
    }
}
