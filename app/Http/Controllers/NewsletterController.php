<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Routing\Controller as BaseController;
use Illuminate\Support\Facades\Mail;
use App\Mail\NewsletterSubscription;
use App\Models\NewsletterSubscriber;

class NewsletterController extends BaseController
{
    /**
     * Handle newsletter subscription and send confirmation email.
     */
    public function subscribe(Request $request)
    {
        $data = $request->validate([
            'email' => 'required|email'
        ]);

        // If already subscribed, return a clear response without sending duplicate email
        $subscriber = NewsletterSubscriber::where('email', $data['email'])->first();
        if ($subscriber) {
            return response()->json(['message' => 'Вы уже подписаны на рассылку'], 409);
        }

        try {
            $subscriber = NewsletterSubscriber::create(['email' => $data['email']]);
        } catch (\Exception $e) {
            logger()->error('Failed to save newsletter subscriber: ' . $e->getMessage());
            return response()->json(['message' => 'Ошибка при подписке на рассылку'], 500);
        }

        try {
            Mail::to($data['email'])->send(new NewsletterSubscription($data['email']));
        } catch (\Exception $e) {
            logger()->error('Newsletter send failed: ' . $e->getMessage());
            return response()->json(['message' => 'Failed to send email'], 500);
        }

        return response()->json(['message' => 'Subscribed'], 200);
    }

    /**
     * Unsubscribe an email from the newsletter (via link)
     */
    public function unsubscribe(Request $request)
    {
        $email = $request->query('email');
        if (!$email) {
            return redirect('/')->with('status', 'Email not provided');
        }

        try {
            \App\Models\NewsletterSubscriber::where('email', $email)->delete();
        } catch (\Exception $e) {
            logger()->error('Failed to unsubscribe: ' . $e->getMessage());
        }

        return redirect('/')->with('status', 'Вы отписаны от рассылки.');
    }
}
