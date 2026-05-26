<!doctype html>
<html>
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>E-mail изменён</title>
    <style>
        body { background: #0f172a; margin:0; padding:0; font-family: 'Inter', sans-serif; }
        .email-wrap { max-width:600px; margin:40px auto; background:#ffffff; border-radius:8px; overflow:hidden; }
        .header { padding:24px; background:#111827; color:#fff; text-align:center; }
        .header h1 { margin:0; font-size:20px; }
        .content { padding:36px 28px; color:#111827; }
        .content p { margin:0 0 18px; font-size:16px; line-height:1.5; }
        .muted { color:#6b7280; font-size:14px; }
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
            <p style="font-size:20px; font-weight:700; margin-bottom:8px;">E-mail изменён</p>
            <p>Здравствуйте<?php echo e(isset($name) && $name ? ' ' . e($name) : ''); ?>!</p>

            <p class="muted">Адрес электронной почты вашего аккаунта был изменён.</p>

            <p class="meta">Новый адрес: <?php echo e($new_email ?? ''); ?></p>

            <p class="muted">Если это сделали вы — никаких действий предпринимать не нужно.</p>

            <p class="muted">Если вы не изменяли адрес электронной почты,<br>пожалуйста, срочно свяжитесь со службой поддержки.</p>
        </div>
        <div class="footer">
            &copy; <?php echo e(date('Y')); ?> Русская Кондитери — Все права защищены.
        </div>
    </div>
</body>
</html>
<?php /**PATH /var/www/u3524078/data/www/rukond.shop/resources/views/emails/email_changed.blade.php ENDPATH**/ ?>