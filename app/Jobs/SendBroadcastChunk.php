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

class SendBroadcastChunk implements ShouldQueue
{
    use Dispatchable, InteractsWithQueue, Queueable, SerializesModels;

    /**
     * @var Broadcast
     */
    public $broadcast;

    /**
     * @var array
     */
    public $emails;

    /**
     * @var int
     */
    public $throttleSeconds;

    /**
     * Create a new job instance.
     *
     * @param Broadcast $broadcast
     * @param array $emails
     * @param int $throttleSeconds
     */
    public function __construct(Broadcast $broadcast, array $emails, int $throttleSeconds = 2)
    {
        $this->broadcast = $broadcast;
        $this->emails = $emails;
        $this->throttleSeconds = $throttleSeconds;
    }

    /**
     * Execute the job.
     *
     * We send emails sequentially inside the job and sleep between sends to
     * avoid provider rate limits (e.g. Mailtrap testing limits).
     *
     * @return void
     */
    public function handle()
    {
        foreach ($this->emails as $email) {
            try {
                $masked = preg_replace('/(^.).*(@.*$)/', '$1***$2', $email);
                Log::info('Broadcast sending to recipient', ['broadcast_id' => $this->broadcast->id, 'recipient' => $masked]);
                Mail::to($email)->send(new BroadcastMail($this->broadcast));
            } catch (\Exception $e) {
                Log::error('Broadcast sending failed: ' . $e->getMessage());
            }

            sleep($this->throttleSeconds);
        }
    }
}
