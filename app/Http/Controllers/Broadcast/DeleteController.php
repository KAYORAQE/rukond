<?php

namespace App\Http\Controllers\Broadcast;

use App\Http\Controllers\Controller;
use App\Models\Broadcast;
use Illuminate\Support\Facades\Storage;

class DeleteController extends Controller
{
    public function __invoke(Broadcast $broadcast)
    {
        if ($broadcast->image) {
            Storage::disk('public')->delete($broadcast->image);
        }

        $broadcast->delete();

        return redirect()->route('admin.broadcast.index');
    }
}
