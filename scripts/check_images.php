<?php

require __DIR__ . '/../vendor/autoload.php';
$app = require_once __DIR__ . '/../bootstrap/app.php';
$kernel = $app->make(Illuminate\Contracts\Console\Kernel::class);
$kernel->bootstrap();

use App\Models\ProductImage;

foreach (ProductImage::all() as $pi) {
    $path = storage_path('app/public/' . $pi->file_path);
    echo $pi->id . ' ' . $pi->file_path . ' ' . (file_exists($path) ? 'OK' : 'MISSING') . PHP_EOL;
}
