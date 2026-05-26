<?php

namespace App\Jobs;

use App\Models\Broadcast;
use Illuminate\Bus\Queueable;
use Illuminate\Foundation\Bus\Dispatchable;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Queue\InteractsWithQueue;
use Illuminate\Queue\SerializesModels;
use Illuminate\Support\Facades\Mail;
use App\Mail\BroadcastMail;
use Illuminate\Support\Facades\Log;

class SendBroadcastEmail implements ShouldQueue
{
    use Dispatchable, InteractsWithQueue, Queueable, SerializesModels;

    /** @var Broadcast */
    public $broadcast;

    /** @var string */
    public $email;

    public function __construct(Broadcast $broadcast, string $email)
    {
        $this->broadcast = $broadcast;
        $this->email = $email;
    }

    public function handle()
    {
        try {
            $masked = preg_replace('/(^.).*(@.*$)/', '$1***$2', $this->email);
            Log::info('Broadcast sending to recipient', ['broadcast_id' => $this->broadcast->id, 'recipient' => $masked]);
            Mail::to($this->email)->send(new BroadcastMail($this->broadcast));
        } catch (\Exception $e) {
            Log::error('Broadcast sending failed: ' . $e->getMessage(), ['exception' => $e]);

            $message = $e->getMessage();

            if (stripos($message, 'Too many emails') !== false || stripos($message, 'Too many emails per second') !== false || stripos($message, '550') !== false) {
                $masked = preg_replace('/(^.).*(@.*$)/', '$1***$2', $this->email);
                Log::warning('Broadcast rate-limited — releasing job with delay', ['recipient' => $masked, 'broadcast_id' => $this->broadcast->id]);
                $this->release(5);
                return;
            }

            throw $e;
        }
    }
}
