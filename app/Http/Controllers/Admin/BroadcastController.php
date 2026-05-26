<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use Inertia\Inertia;

class BroadcastController extends Controller
{
    public function __invoke()
    {
        // Simple static page for admin broadcasts — can be expanded later
        return Inertia::render('Admin/Broadcast/Index');
    }
}

