<?php

namespace App\Http\Controllers\Auth;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use App\Models\User;
use Illuminate\Support\Facades\Hash;
use Illuminate\Validation\ValidationException;

class LoginController extends Controller
{
    public function __invoke(Request $request)
    {
        $credentials = $request->validate([
            'email' => ['required','email'],
            'password' => ['required'],
        ]);

        $remember = (bool) $request->input('remember', false);

        $user = User::where('email', $credentials['email'])->first();
        if (!$user) {
            $message = ['email' => ['E-mail указан неверно']];
            throw ValidationException::withMessages($message);
        }

        if (!Hash::check($credentials['password'], $user->password)) {
            $message = ['password' => ['Не правильный пароль']];
            throw ValidationException::withMessages($message);
        }

        $routeName = $request->route() ? $request->route()->getName() : null;
        if ($routeName === 'admin.login.attempt' && ! ($user->is_admin ?? false)) {
            $message = ['email' => ['У вас нет доступа в админ-панель']];
            throw ValidationException::withMessages($message);
        }

        // Block login if the user's email is not verified
        if (is_null($user->email_verified_at)) {
            $message = ['email' => ['Пожалуйста подтвердите ваш E-mail по ссылке из письма. Если письмо не пришло — проверьте спам или запросите повторную отправку на странице подтверждения.']];
            throw ValidationException::withMessages($message);
        }
        Auth::login($user, $remember);
        $request->session()->regenerate();

        $defaultRedirect = route('profile.index');
        if ($routeName === 'admin.login.attempt' && ($user->is_admin ?? false)) {
            $defaultRedirect = route('admin.main.index');
        }

        return redirect()->intended($defaultRedirect);
    }
}
