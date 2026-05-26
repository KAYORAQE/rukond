<!doctype html>
<html>
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Подтверждение подписки</title>
  <style>
    body { background: #0f172a; margin:0; padding:0; font-family: 'Inter', sans-serif; }
    .email-wrap { max-width:600px; margin:40px auto; background:#ffffff; border-radius:8px; overflow:hidden; }
    .header { padding:24px; background:#111827; color:#fff; text-align:center; }
    .header h1 { margin:0; font-size:20px; }
    .content { padding:36px 28px; color:#111827; }
    .content p { margin:0 0 12px; font-size:15px; line-height:1.5; }
    .muted { color:#6b7280; font-size:13px; }
    .btn { display:inline-block; padding:12px 18px; background:#10b981; color:#fff; border-radius:8px; text-decoration:none; font-weight:600; }
    .footer { padding:18px; text-align:center; font-size:12px; color:#9ca3af; background:#f8fafc; }
  </style>
</head>
<body>
  <div class="email-wrap">
    <div class="header">
      <h1>Русская Кондитери</h1>
    </div>
    <div class="content">
      <p style="font-size:18px; font-weight:600; margin-bottom:6px">Здравствуйте!</p>
      <p>Вы оставили заявку на подписку на рассылку нашего магазина сладостей 🍰</p>
      <p>Чтобы начать получать эксклюзивные предложения, скидки и новости — пожалуйста, подтвердите ваш email, нажав на кнопку ниже:</p>

      @php
        $confirmUrl = $confirmUrl ?? (isset($token) ? url('/subscription/confirm/' . $token) : '#');
      @endphp

      <p style="margin:22px 0; text-align:center">
        <a href="{{ $confirmUrl }}" class="btn">👉 Подтвердить подписку</a>
      </p>

      <p class="muted">Если кнопка не сработает, скопируйте и вставьте в браузер ссылку: <br>{{ $confirmUrl }}</p>
      <p class="muted" style="margin-top:12px">Если вы не оставляли заявку, просто проигнорируйте это письмо.</p>
    </div>
    <div class="footer">
      &copy; {{ date('Y') }} Русская Кондитери — Все права защищены.
    </div>
  </div>
</body>
</html>
