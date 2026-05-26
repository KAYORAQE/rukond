<!doctype html>
<html>
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Чек заказа</title>
  <style>
    body { background: #0f172a; margin:0; padding:0; font-family: 'Inter', sans-serif; }
    .email-wrap { max-width:600px; margin:40px auto; background:#ffffff; border-radius:8px; overflow:hidden; }
    .header { padding:24px; background:#111827; color:#fff; text-align:center; }
    .header h1 { margin:0; font-size:20px; }
    .content { padding:36px 28px; color:#111827; }
    .content p { margin:0 0 12px; font-size:15px; line-height:1.5; }
    .muted { color:#6b7280; font-size:13px; }
    .footer { padding:18px; text-align:center; font-size:12px; color:#9ca3af; background:#f8fafc; }
    .items { width:100%; border-collapse:collapse; margin-top:8px; }
    .items th { text-align:left; padding:8px 0; font-weight:700; border-bottom:1px solid #eee; }
    .items td { padding:8px 0; border-bottom:1px solid #f6f6f6; }
    .total { font-weight:700; text-align:right; }
  </style>
</head>
<body>
  <div class="email-wrap">
    <div class="header">
      <h1>Русская Кондитери</h1>
    </div>
    <div class="content">
      <p style="font-size:18px; font-weight:600; margin-bottom:6px">Спасибо за заказ</p>
      <p class="muted">Ниже — краткая информация о вашем заказе.</p>

      <table style="width:100%;margin-top:16px;margin-bottom:8px;">
        <tr>
          <td style="font-weight:700">Заказ:</td>
          <td>#<?php echo e($order->id ?? '—'); ?></td>
        </tr>
        <tr>
          <td style="font-weight:700">Дата:</td>
          <td>
            <?php
              try {
                $dt = isset($order->created_at) ? \Carbon\Carbon::parse($order->created_at) : \Carbon\Carbon::now();
                $dt = $dt->setTimezone(config('app.timezone'));
              } catch (\Throwable $e) {
                $dt = \Carbon\Carbon::now();
              }
            ?>
            <?php echo e($dt->format('d.m.Y H:i')); ?>

          </td>
        </tr>
        <tr>
          <td style="font-weight:700">Получатель:</td>
          <td><?php echo e($order->name ?? '—'); ?> — <?php echo e($order->phone ?? '—'); ?></td>
        </tr>
        <tr>
          <td style="font-weight:700">Email:</td>
          <td><?php echo e($order->email ?? '—'); ?></td>
        </tr>
      </table>

      <table class="items">
        <thead>
          <tr>
            <th>Товар</th>
            <th>Кол-во</th>
            <th>Цена</th>
            <th style="text-align:right">Сумма</th>
          </tr>
        </thead>
        <tbody>
          <?php $__empty_1 = true; $__currentLoopData = $items; $__env->addLoop($__currentLoopData); foreach($__currentLoopData as $it): $__env->incrementLoopIndices(); $loop = $__env->getLastLoop(); $__empty_1 = false; ?>
            <tr>
              <td><?php echo e($it->title ?? ($it->name ?? 'Товар')); ?></td>
              <td><?php echo e($it->qty ?? ($it->quantity ?? 1)); ?></td>
              <td><?php echo e(isset($it->price) ? number_format($it->price,2,',','') . ' ₽' : '—'); ?></td>
              <td style="text-align:right"><?php echo e(isset($it->subtotal) ? number_format($it->subtotal,2,',','') . ' ₽' : (isset($it->price) && isset($it->qty) ? number_format($it->price*$it->qty,2,',','') . ' ₽' : '—')); ?></td>
            </tr>
          <?php endforeach; $__env->popLoop(); $loop = $__env->getLastLoop(); if ($__empty_1): ?>
            <tr><td colspan="4">Нет товаров</td></tr>
          <?php endif; ?>
        </tbody>
        <tfoot>
          <tr>
            <td colspan="3" class="total">Итого:</td>
            <td style="text-align:right"><?php echo e(isset($totals['total']) ? number_format($totals['total'],2,',','') . ' ₽' : (collect($items)->reduce(function($s,$i){ return $s + ((float)($i->subtotal ?? ($i->price * $i->qty ?? 0))); },0) ? number_format(collect($items)->reduce(function($s,$i){ return $s + ((float)($i->subtotal ?? ($i->price * $i->qty ?? 0))); },0),2,',','') . ' ₽' : '—')); ?></td>
          </tr>
        </tfoot>
      </table>

      <p class="muted" style="margin-top:12px">Если у вас есть вопросы, ответьте на это письмо или свяжитесь с нами по телефону в профиле.</p>
    </div>
    <div class="footer">
      &copy; <?php echo e(date('Y')); ?> Русская Кондитери — Все права защищены.
    </div>
  </div>
</body>
</html>
<?php /**PATH /var/www/u3524078/data/www/rukond.shop/resources/views/emails/order_receipt.blade.php ENDPATH**/ ?>