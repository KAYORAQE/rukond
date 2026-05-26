<?php

namespace App\Mail;

use Illuminate\Bus\Queueable;
use Illuminate\Mail\Mailable;
use Illuminate\Queue\SerializesModels;

class OrderReceiptMail extends Mailable
{
    use Queueable, SerializesModels;

    public $order;
    public $items;
    public $totals;

    /**
     * Create a new message instance.
     */
    public function __construct($order, $items = [], $totals = null)
    {
        $this->order = $order;
        $this->items = $items;
        $this->totals = $totals;
    }

    /**
     * Build the message.
     */
    public function build()
    {
        $subject = 'Подтверждение заказа' . (isset($this->order->id) ? ' #' . $this->order->id : '');
        return $this->subject($subject)
                    ->view('emails.order_receipt')
                    ->with([
                        'order' => $this->order,
                        'items' => $this->items,
                        'totals' => $this->totals,
                    ]);
    }
}
