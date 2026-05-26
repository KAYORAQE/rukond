<?php
require __DIR__ . '/../vendor/autoload.php';
$app = require __DIR__ . '/../bootstrap/app.php';
$kernel = $app->make(Illuminate\Contracts\Console\Kernel::class);
$kernel->bootstrap();

$t = \App\Models\Testimonial::find(1);
if (! $t) {
    echo "no-record\n";
    exit;
}
$t->author = 'Иван';
$t->city = 'Саранск';
$t->text = 'ТОппп';
$t->avatar = 'http://shop.loc/uploads/test.jpg';
$t->save();
echo "saved\n";
