<?php

namespace App\Http\Controllers\Auth;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Str;
use Illuminate\Support\Facades\Mail;
use App\Mail\PasswordResetCode;
use App\Models\User;

class PasswordResetController extends Controller
{
    // Generate and send numeric code to user's email
    public function requestCode(Request $request)
    {
        $request->validate(['email' => 'required|email']);
        $email = $request->input('email');
        $user = User::where('email', $email)->first();
        if (!$user) {
            return response()->json(['message' => 'Пользователь с таким email не найден.'], 422);
        }

        // generate 6-digit code
        $code = str_pad(rand(0, 999999), 6, '0', STR_PAD_LEFT);

        // store hashed code in password_resets table
        DB::table('password_resets')->updateOrInsert(
            ['email' => $email],
            ['token' => Hash::make($code), 'created_at' => now()]
        );

        // send email with code
        Mail::to($email)->send(new PasswordResetCode($code, $user));

        return response()->json(['message' => 'Код отправлен.']);
    }

    // Verify code
    public function verifyCode(Request $request)
    {
        $request->validate(['email' => 'required|email', 'code' => 'required']);
        $email = $request->input('email');
        $code = $request->input('code');

        $row = DB::table('password_resets')->where('email', $email)->first();
        if (!$row) return response()->json(['message' => 'Код не найден.'], 422);

        // check expiry (60 minutes)
        if (strtotime($row->created_at) < strtotime('-60 minutes')) {
            return response()->json(['message' => 'Код устарел. Запросите новый.'], 422);
        }

        if (!Hash::check($code, $row->token)) {
            return response()->json(['message' => 'Неверный код.'], 422);
        }

        return response()->json(['message' => 'Код подтверждён.']);
    }

    // Reset password using verified code
    public function reset(Request $request)
    {
        $request->validate([
            'email' => 'required|email',
            'code' => 'required',
            'password' => 'required|min:8|confirmed',
        ]);

        $email = $request->input('email');
        $code = $request->input('code');

        $row = DB::table('password_resets')->where('email', $email)->first();
        if (!$row) return response()->json(['message' => 'Код не найден.'], 422);
        if (strtotime($row->created_at) < strtotime('-60 minutes')) {
            return response()->json(['message' => 'Код устарел. Запросите новый.'], 422);
        }
        if (!Hash::check($code, $row->token)) {
            return response()->json(['message' => 'Неверный код.'], 422);
        }

        $user = User::where('email', $email)->first();
        if (!$user) return response()->json(['message' => 'Пользователь не найден.'], 422);

        $user->password = Hash::make($request->input('password'));
        $user->setRememberToken(Str::random(60));
        $user->save();

        // delete reset row
        DB::table('password_resets')->where('email', $email)->delete();

        // optionally log the user in (not doing this, just redirect client)
        return response()->json(['message' => 'Пароль успешно изменён.']);
    }
}
