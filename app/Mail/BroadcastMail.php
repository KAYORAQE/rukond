<?php

namespace App\Mail;

use Illuminate\Bus\Queueable;
use Illuminate\Mail\Mailable;
use Illuminate\Queue\SerializesModels;
use App\Models\Broadcast;

class BroadcastMail extends Mailable
{
    use Queueable, SerializesModels;

    public $broadcast;

    /**
     * Create a new message instance.
     */
    public function __construct(Broadcast $broadcast)
    {
        $this->broadcast = $broadcast;
    }

    /**
     * Build the message.
     */
    public function build()
    {
        return $this->subject($this->broadcast->title ?? 'Рассылка')
                    ->view('emails.broadcast');
    }
}
