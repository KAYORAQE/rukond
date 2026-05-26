<?php

namespace App\Mail;

use Illuminate\Bus\Queueable;
use Illuminate\Mail\Mailable;
use Illuminate\Queue\SerializesModels;

class UserQuestion extends Mailable
{
    use Queueable, SerializesModels;

    public $question;
    public $phone;

    /**
     * Create a new message instance.
     */
    public function __construct(array $data)
    {
        $this->question = $data['question'] ?? '';
        $this->phone = $data['phone'] ?? '';
    }

    /**
     * Build the message.
     */
    public function build()
    {
        return $this->subject('Вопрос от пользователя сайта')
                    ->view('emails.user_question')
                    ->with([
                        'question' => $this->question,
                        'phone' => $this->phone,
                    ]);
    }
}
