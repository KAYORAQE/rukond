<?php

namespace App\Http\Controllers\Broadcast;

use App\Http\Controllers\Controller;
use App\Models\Broadcast;
use App\Models\NewsletterSubscriber;
use Inertia\Inertia;

class IndexController extends Controller
{
    public function __invoke()
    {
        $broadcasts = Broadcast::all();
        $subscribers = NewsletterSubscriber::orderBy('created_at', 'desc')->get();

        return Inertia::render('Admin/Broadcast/Index', [
            'broadcasts' => $broadcasts,
            'subscribers' => $subscribers,
        ]);
    }
}
