<?php

namespace App\Mail;

use Illuminate\Bus\Queueable;
use Illuminate\Mail\Mailable;
use Illuminate\Queue\SerializesModels;

class NewsletterSubscription extends Mailable
{
    use Queueable, SerializesModels;

    public $subscriberEmail;

    /**
     * Create a new message instance.
     */
    public function __construct($email)
    {
        $this->subscriberEmail = $email;
    }

    /**
     * Build the message.
     */
    public function build()
    {
        // Calculate promo expiry: 14 days from now
        $promo_expires = now()->addDays(14)->format('d.m.Y');

        return $this->subject('Вы подписались на рассылку')
                    ->view('emails.newsletter_subscription')
                    ->with([
                        'email' => $this->subscriberEmail,
                        'promo_expires' => $promo_expires,
                    ]);
    }
}
