<?php

namespace App\Http\Controllers\Broadcast;

use App\Http\Controllers\Controller;
use App\Models\Broadcast;
use Inertia\Inertia;

class EditController extends Controller
{
    public function __invoke(Broadcast $broadcast)
    {
        return Inertia::render('Admin/Broadcast/Edit', [
            'broadcast' => $broadcast,
        ]);
    }
}
