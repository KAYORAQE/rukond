<?php

namespace App\Http\Controllers\Broadcast;

use App\Http\Controllers\Controller;
use App\Http\Requests\Broadcast\UpdateRequest;
use App\Models\Broadcast;
use Illuminate\Support\Facades\Storage;

class UpdateController extends Controller
{
    public function __invoke(UpdateRequest $request, Broadcast $broadcast)
    {
        $data = $request->validated();

        if ($request->hasFile('image')) {
            // delete old
            if ($broadcast->image) {
                Storage::disk('public')->delete($broadcast->image);
            }
            $data['image'] = $request->file('image')->store('images', 'public');
        }

        $broadcast->update($data);

        return redirect()->route('admin.broadcast.show', $broadcast);
    }
}
