<?php

namespace App\Http\Controllers\Auth;

use App\Http\Controllers\Controller;
use App\Models\User;
use Illuminate\Auth\Events\Registered;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Validator;

class RegisterController extends Controller
{
    /**
     * Handle an incoming registration request.
     */
    public function __invoke(Request $request)
    {
        $data = $request->validate([
            'name' => ['required', 'string', 'max:255'],
            'username' => ['nullable', 'string', 'max:255'],
            'email' => ['required', 'email', 'max:255', 'unique:users,email'],
            'password' => ['required', 'string', 'min:8'],
            'agree' => ['accepted'],
            'age' => ['nullable', 'integer', 'min:0'],
            'gender' => ['nullable', 'in:male,female,other'],
        ]);

        $gender = null;
        if (isset($data['gender'])) {
            if ($data['gender'] === 'male') $gender = User::GENDER_MALE;
            elseif ($data['gender'] === 'female') $gender = User::GENDER_FEMALE;
            else $gender = null; 
        }

        $user = User::create([
            'name' => $data['name'],
            'surname' => $data['username'] ?? null,
            'email' => $data['email'],
            'password' => Hash::make($data['password']),
            'age' => isset($data['age']) ? (int)$data['age'] : null,
            'gender' => $gender,
        ]);

        event(new Registered($user));

        if ($request->expectsJson()) {
            return response()->json(['status' => 'verification_sent']);
        }

        return redirect()->route('verification.notice');
    }
}
