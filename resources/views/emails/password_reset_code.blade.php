<!doctype html>
<html>
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>Код для сброса пароля</title>
    <style>
        body { background: #0f172a; margin:0; padding:0; font-family: 'Inter', sans-serif; }
        .email-wrap { max-width:600px; margin:40px auto; background:#ffffff; border-radius:8px; overflow:hidden; }
        .header { padding:24px; background:#111827; color:#fff; text-align:center; }
        .header h1 { margin:0; font-size:20px; }
        .content { padding:36px 28px; color:#111827; text-align:center; }
        .content p { margin:0 0 12px; font-size:15px; line-height:1.5; }
        .code { display:inline-block; font-size:22px; font-weight:700; background:#f3f9f4; padding:10px 14px; border-radius:6px; color:#0b7a3e; letter-spacing:4px; margin-top:8px; }
        .muted { color:#6b7280; font-size:13px; }
        .footer { padding:18px; text-align:center; font-size:12px; color:#9ca3af; background:#f8fafc; }
    </style>
</head>
<body>
    <div class="email-wrap">
        <div class="header">
            <h1>Русская Кондитери</h1>
        </div>
        <div class="content">
            <p style="font-size:18px; font-weight:600;">Восстановление доступа</p>
            <p class="muted">Здравствуйте{{ isset($user->name) ? ' ' . e($user->name) : '' }},</p>
            <p class="muted">Вы запросили сброс пароля. Ваш код подтверждения:</p>
            <div class="code">{{ $code }}</div>
            <p class="muted" style="margin-top:12px">Код действителен в течение 60 минут. Если вы не запрашивали сброс пароля, проигнорируйте это письмо.</p>
        </div>
        <div class="footer">
            &copy; {{ date('Y') }} {{ config('mail.from.name') }}
        </div>
    </div>
</body>
</html>