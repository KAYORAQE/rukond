<?php

namespace App\Http\Controllers\Broadcast;

use App\Http\Controllers\Controller;
use App\Http\Requests\Broadcast\StoreRequest;
use App\Models\Broadcast;
use App\Models\NewsletterSubscriber;
use App\Jobs\SendBroadcastChunk;
use Illuminate\Support\Facades\Log;

class StoreController extends Controller
{
    public function __invoke(StoreRequest $request)
    {
        Log::info('BROADCAST STORE STARTED');

        $data = $request->validated();

        /*
        |--------------------------------------------------------------------------
        | IMAGE UPLOAD (SAFE MODE)
        |--------------------------------------------------------------------------
        */
        try {
            if ($request->hasFile('image')) {

                Log::info('IMAGE UPLOAD DETECTED');

                $file = $request->file('image');

                Log::info('IMAGE INFO', [
                    'name' => $file->getClientOriginalName(),
                    'size' => $file->getSize(),
                    'mime' => $file->getMimeType(),
                ]);

                $path = $file->store('images', 'public');

                Log::info('IMAGE STORED', [
                    'path' => $path
                ]);

                $data['image'] = $path;
            }
        } catch (\Throwable $e) {

            Log::error('IMAGE UPLOAD FAILED', [
                'message' => $e->getMessage()
            ]);

            return back()->withErrors([
                'image' => 'Ошибка загрузки изображения'
            ]);
        }

        /*
        |--------------------------------------------------------------------------
        | CREATE BROADCAST
        |--------------------------------------------------------------------------
        */
        $broadcast = Broadcast::create($data);

        Log::info('BROADCAST CREATED', [
            'id' => $broadcast->id
        ]);

        /*
        |--------------------------------------------------------------------------
        | QUEUE DISPATCH
        |--------------------------------------------------------------------------
        */
        try {
            $throttleSeconds = (int) env('BROADCAST_THROTTLE_SECONDS', 5);

            NewsletterSubscriber::whereNotNull('email')
                ->chunk(100, function ($subs) use ($broadcast, $throttleSeconds) {

                    Log::info('CHUNK CALLED', [
                        'count' => $subs->count()
                    ]);

                    $emails = $subs->pluck('email')
                        ->filter()
                        ->values()
                        ->all();

                    Log::info('EMAILS COUNT', [
                        'count' => count($emails)
                    ]);

                    if (empty($emails)) {
                        Log::warning('EMPTY EMAIL CHUNK SKIPPED');
                        return;
                    }

                    SendBroadcastChunk::dispatch($broadcast, $emails, $throttleSeconds)
                        ->onQueue('broadcasts');

                    Log::info('JOB DISPATCHED');
                });

        } catch (\Throwable $e) {

            Log::error('BROADCAST QUEUE FAILED', [
                'message' => $e->getMessage()
            ]);
        }

        return redirect()->route('admin.broadcast.index', [], 303);
    }
}