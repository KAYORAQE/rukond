<?php

require __DIR__ . '/../vendor/autoload.php';

// Bootstrap the framework
$app = require_once __DIR__ . '/../bootstrap/app.php';

$kernel = $app->make(Illuminate\Contracts\Http\Kernel::class);

$request = Illuminate\Http\Request::create('/api/products/filters', 'GET');
$response = $kernel->handle($request);

// print status and body
echo "Status: " . $response->getStatusCode() . PHP_EOL;
echo $response->getContent() . PHP_EOL;

$kernel->terminate($request, $response);
