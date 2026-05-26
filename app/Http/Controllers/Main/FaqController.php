<?php

namespace App\Http\Controllers\Main;

use Illuminate\Http\Request;
use Illuminate\Routing\Controller as BaseController;
use Illuminate\Support\Facades\Mail;
use App\Mail\UserQuestion;

class FaqController extends BaseController
{
    /**
     * Receive question from frontend and send email to admin.
     */
    public function sendQuestion(Request $request)
    {
        $data = $request->validate([
            'question' => ['required', 'string', 'max:1000'],
            'phone' => ['nullable', 'string', 'max:255'],
        ]);

        try {
            $admin = config('mail.from.address') ?: env('MAIL_FROM_ADDRESS');
            if (!$admin) {
                throw new \Exception('Admin email not configured');
            }

            Mail::to($admin)->send(new UserQuestion($data));
        } catch (\Exception $e) {
            logger()->error('Failed to send faq question: ' . $e->getMessage());
            return response()->json(['message' => 'Не удалось отправить сообщение'], 500);
        }

        return response()->json(['message' => 'Вопрос отправлен'], 200);
    }
}
