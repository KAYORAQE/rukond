<?php

namespace App\Mail;

use Illuminate\Bus\Queueable;
use Illuminate\Mail\Mailable;
use Illuminate\Queue\SerializesModels;
use App\Models\User;

class PasswordResetCode extends Mailable
{
    use Queueable, SerializesModels;

    public $code;
    public $user;

    public function __construct(string $code, User $user)
    {
        $this->code = $code;
        $this->user = $user;
    }

    public function build()
    {
        return $this->subject('Код для сброса пароля')
            ->view('emails.password_reset_code')
            ->with(['code' => $this->code, 'user' => $this->user]);
    }
}
