<?php

namespace App\Mail;

use Illuminate\Bus\Queueable;
use Illuminate\Mail\Mailable;
use Illuminate\Queue\SerializesModels;

class ConfirmNewEmail extends Mailable
{
    use Queueable, SerializesModels;

    public $user;
    public $confirmUrl;

    /**
     * Create a new message instance.
     */
    public function __construct($user, $confirmUrl)
    {
        $this->user = $user;
        $this->confirmUrl = $confirmUrl;
    }

    /**
     * Build the message.
     */
    public function build()
    {
        return $this->subject('Подтвердите новый адрес электронной почты')
            ->view('emails.confirm_new_email')
            ->with([
                'name' => $this->user->name ?? '',
                'confirmUrl' => $this->confirmUrl,
            ]);
    }
}
