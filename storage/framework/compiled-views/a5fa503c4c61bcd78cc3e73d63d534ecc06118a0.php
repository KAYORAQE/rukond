<!doctype html>
<html>
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Рассылка</title>
  <style>
    body { background: #0f172a; margin:0; padding:0; font-family: 'Inter', sans-serif; }
    .email-wrap { max-width:600px; margin:40px auto; background:#ffffff; border-radius:8px; overflow:hidden; }
    .header { padding:24px; background:#111827; color:#fff; text-align:center; }
    .header h1 { margin:0; font-size:20px; }
    .content { padding:36px 28px; color:#111827; }
    .content p { margin:0 0 12px; font-size:15px; line-height:1.5; }
    .muted { color:#6b7280; font-size:13px; }
    .footer { padding:18px; text-align:center; font-size:12px; color:#9ca3af; background:#f8fafc; }
    .broadcast-image { width:100%; border-radius:6px; margin:12px 0; }
  </style>
</head>
<body>
  <div class="email-wrap">
    <div class="header">
      <h1>Русская Кондитери</h1>
    </div>
    <div class="content">
      <p style="font-size:18px; font-weight:600; margin-bottom:6px"><?php echo e($broadcast->title ?? 'Новое сообщение'); ?></p>
      <p class="muted"><?php echo e($broadcast->text ?? ''); ?></p>

      <?php if(!empty($broadcast->image)): ?>
    <img
        class="broadcast-image"
        src="<?php echo e(asset('storage/' . $broadcast->image)); ?>"
        alt="Изображение рассылки"
    >
<?php endif; ?>

      <p class="muted" style="margin-top:12px">Если вы не хотите получать такие письма, вы можете отписаться в профиле.</p>
    </div>
    <div class="footer">
      &copy; <?php echo e(date('Y')); ?> Русская Кондитери
    </div>
  </div>
</body>
</html>
<?php /**PATH /var/www/u3524078/data/www/rukond.shop/resources/views/emails/broadcast.blade.php ENDPATH**/ ?>