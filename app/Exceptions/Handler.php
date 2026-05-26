<?php

namespace App\Exceptions;

use Illuminate\Foundation\Exceptions\Handler as ExceptionHandler;
use Throwable;
use Illuminate\Session\TokenMismatchException;

class Handler extends ExceptionHandler
{
    /**
     * A list of the exception types that are not reported.
     *
     * @var array<int, class-string<Throwable>>
     */
    protected $dontReport = [
        //
    ];

    /**
     * A list of the inputs that are never flashed for validation exceptions.
     *
     * @var array<int, string>
     */
    protected $dontFlash = [
        'current_password',
        'password',
        'password_confirmation',
    ];

    /**
     * Register the exception handling callbacks for the application.
     *
     * @return void
     */
    public function register()
    {
        $this->reportable(function (Throwable $e) {
            //
        });

        // Возвращаем понятный JSON для XHR-запросов при истечении CSRF токена
        $this->renderable(function (TokenMismatchException $e, $request) {
            if ($request->expectsJson() || $request->wantsJson()) {
                return response()->json(['message' => 'Сессия истекла (CSRF token mismatch). Обновите страницу и повторите попытку.'], 419);
            }
        });
    }
}
