<!doctype html>
<html>
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>Вопрос от пользователя</title>
    <style>
        body { background: #0f172a; margin:0; padding:0; font-family: 'Inter', sans-serif; }
        .email-wrap { max-width:600px; margin:40px auto; background:#ffffff; border-radius:8px; overflow:hidden; word-break:break-word; }
        .header { padding:24px; background:#111827; color:#fff; text-align:center; }
        .header h1 { margin:0; font-size:20px; }
        .content { padding:28px; color:#111827; }
        .content p { margin:0 0 12px; font-size:15px; line-height:1.5; }
        .label { font-weight:700; color:#111827; margin-bottom:6px; display:block; }
        .muted { color:#6b7280; font-size:13px; }
        .footer { padding:16px; text-align:center; font-size:12px; color:#9ca3af; background:#f8fafc; }
        .note { background:#f3f4f6; padding:12px; border-radius:6px; border:1px solid #e5e7eb; white-space:pre-wrap; word-wrap:break-word; overflow-wrap:break-word; -ms-word-break:break-word; word-break:break-word; hyphens:auto; }
    </style>
</head>
<body>
    <div class="email-wrap">
        <div class="header">
            <h1>Вопрос от пользователя</h1>
        </div>
        <div class="content">
            <p class="label">Вопрос:</p>
            <div class="note"><?php echo nl2br(e($question ?? '')); ?></div>

            <p style="margin-top:16px" class="label">Телефон:</p>
            <p class="muted"><?php echo e($phone ?? 'Не указан'); ?></p>

            <p style="margin-top:18px" class="muted">Письмо отправлено с сайта <?php echo e(url('/')); ?></p>
        </div>
        <div class="footer">
            &copy; <?php echo e(date('Y')); ?> Русская Кондитери
        </div>
    </div>
</body>
</html>
<?php /**PATH /var/www/u3524078/data/www/rukond.shop/resources/views/emails/user_question.blade.php ENDPATH**/ ?>