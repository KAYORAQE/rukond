<?php

namespace App\Http\Controllers\Broadcast;

use App\Http\Controllers\Controller;
use App\Models\NewsletterSubscriber;

class SubscriberDeleteController extends Controller
{
    public function __invoke(NewsletterSubscriber $subscriber)
    {
        try {
            $subscriber->delete();
        } catch (\Exception $e) {
            logger()->error('Failed to delete newsletter subscriber: ' . $e->getMessage());
        }

        return redirect()->route('admin.broadcast.index');
    }
}
