<?php
echo "<pre>Start init...\n";

$commands = [
    'composer install --no-dev --prefer-dist --optimize-autoloader',
    'php artisan key:generate',
    'php artisan migrate --force',
    'php artisan cache:clear',
    'php artisan config:cache',
    'php artisan route:cache',
    'php artisan view:cache',
];

foreach ($commands as $command) {
    echo "\n>> $command\n";
    passthru($command . ' 2>&1', $status);
    echo "\nStatus: $status\n";
}

echo "\nDone.\n</pre>";