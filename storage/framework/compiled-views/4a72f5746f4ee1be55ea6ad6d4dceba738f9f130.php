<!doctype html>
<html>
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>Подтвердите новый адрес электронной почты</title>
    <style>
        body { background: #0f172a; margin:0; padding:0; font-family: 'Inter', sans-serif; }
        .email-wrap { max-width:600px; margin:40px auto; background:#ffffff; border-radius:8px; overflow:hidden; }
        .header { padding:24px; background:#111827; color:#fff; text-align:center; }
        .header h1 { margin:0; font-size:20px; }
        .content { padding:36px 28px; text-align:center; color:#111827; }
        .content p { margin:0 0 18px; font-size:16px; line-height:1.5; }
        .btn { display:inline-block; padding:12px 20px; background:#2563eb; color:#fff; border-radius:8px; text-decoration:none; font-weight:600; }
        .muted { color:#6b7280; font-size:13px; }
        .footer { padding:18px; text-align:center; font-size:12px; color:#9ca3af; background:#f8fafc; }
        .meta { font-weight:600; margin-top:12px; }
    </style>
</head>
<body>
    <div class="email-wrap">
        <div class="header">
            <h1>Русская Кондитери</h1>
        </div>
        <div class="content">
            <p style="font-size:18px; font-weight:600;">Подтвердите новый адрес электронной почты</p>
            <p class="muted">Здравствуйте<?php echo e(isset($name) && $name ? ' ' . e($name) : ''); ?>, мы получили запрос на смену адреса электронной почты для вашего аккаунта. Чтобы подтвердить новый адрес, нажмите кнопку ниже. Ссылка действительна 24 часа.</p>
            <p style="margin-top:22px">
                <a class="btn" href="<?php echo e($confirmUrl); ?>">Подтвердить новый адрес</a>
            </p>
            <p class="muted" style="margin-top:18px">Если кнопка не работает, вставьте ссылку в адресную строку браузера:</p>
            <p class="muted" style="word-break:break-all"><?php echo e($confirmUrl); ?></p>
            <p class="meta">Новый адрес: <?php echo e($user->pending_email ?? ''); ?></p>
            <p class="muted">Если вы не запрашивали смену адреса, просто проигнорируйте это письмо — ваш текущий адрес останется без изменений.</p>
        </div>
        <div class="footer">
            &copy; <?php echo e(date('Y')); ?> Русская Кондитери — Все права защищены.
        </div>
    </div>
</body>
</html>
<?php /**PATH /var/www/u3524078/data/www/rukond.shop/resources/views/emails/confirm_new_email.blade.php ENDPATH**/ ?>