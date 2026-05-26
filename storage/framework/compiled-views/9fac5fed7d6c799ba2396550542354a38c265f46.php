<!doctype html>
<html>
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>Вы подписались на рассылку</title>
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
        .promo-badge { display:inline-block; background:#f3f4f6; color:#111827; font-family: 'Inter', sans-serif; padding:8px 14px; border-radius:6px; font-weight:700; letter-spacing:0.6px; border:1px solid #e5e7eb; }
        .unsubscribe { display:inline-block; padding:10px 14px; background:#f3f4f6; color:#111827; border-radius:8px; text-decoration:none; font-size:14px; margin-left:10px; }
        .actions { margin-top:18px; }
        .small-note { font-size:14px; color:#374151; margin-top:8px; }
    </style>
</head>
<body>
    <div class="email-wrap">
        <div class="header">
            <h1>Русская Кондитери</h1>
        </div>
        <div class="content">
            <p style="font-size:18px; font-weight:600;">Вы подписались на рассылку</p>
            <p class="muted">Вы успешно подписались на рассылку нашего магазина.</p>
            <p class="muted" style="margin-top:6px">Адрес подписки: <strong><?php echo e(isset($email) ? e($email) : (isset($user) && isset($user->email) ? e($user->email) : '')); ?></strong></p>
            <p style="margin-top:22px; font-size:16px;">Ваш промокод:</p>
            <p style="margin-top:8px;"><span class="promo-badge">KOND5</span></p>
            <p class="small-note">Скидка применяется при оформлении заказа.</p>
            <p class="muted" style="margin-top:8px">Промокод действует до: <strong><?php echo e($promo_expires ?? '28.02.2026'); ?></strong></p>

            <div class="actions">
                <a class="btn" href="<?php echo e(url('/')); ?>">Перейти в магазин →</a>
                <a class="unsubscribe" href="<?php echo e(url('/unsubscribe?email=' . ($email ?? (isset($user) && isset($user->email) ? $user->email : '')))); ?>">Отписаться</a>
            </div>

            <p class="muted" style="margin-top:18px">Если вы не подписывались, просто проигнорируйте это письмо или воспользуйтесь ссылкой отписки выше.</p>
        </div>
        <div class="footer">
            &copy; <?php echo e(date('Y')); ?> Русская Кондитери — Все права защищены.
        </div>
    </div>
</body>
</html>
<?php /**PATH /var/www/u3524078/data/www/rukond.shop/resources/views/emails/newsletter_subscription.blade.php ENDPATH**/ ?>