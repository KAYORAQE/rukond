# nginx.conf - примерная конфигурация для Laravel приложения
# Используется, если вы захотите развернуть на Nginx вместо Apache

server {
    listen 80;
    server_name shop.loc;
    root /home/user/domains/shop/public;  # ⚠️ ВАЖНО: root должен быть /public, не корень проекта!

    # Логирование
    access_log /var/log/nginx/shop_access.log;
    error_log /var/log/nginx/shop_error.log;

    # ✅ Запретить доступ к чувствительным файлам и директориям
    location ~ /\.env {
        deny all;
    }

    location ~ /\.git {
        deny all;
    }

    location /vendor {
        deny all;
    }

    location /storage {
        deny all;
    }

    location /bootstrap {
        deny all;
    }

    location /config {
        deny all;
    }

    location /routes {
        deny all;
    }

    location /database {
        deny all;
    }

    location /tests {
        deny all;
    }

    location /composer.json {
        deny all;
    }

    location /composer.lock {
        deny all;
    }

    location /artisan {
        deny all;
    }

    # ✅ Разрешить доступ только к статическим файлам в /public
    location ~* \.(js|css|png|jpg|jpeg|gif|ico|svg|woff|woff2|ttf|eot)$ {
        expires 30d;
        add_header Cache-Control "public, immutable";
    }

    # ✅ Основной обработчик для Laravel (всё другое -> index.php)
    location / {
        try_files $uri $uri/ /index.php?$query_string;
    }

    # ✅ Передать PHP на обработчик
    location ~ \.php$ {
        fastcgi_pass 127.0.0.1:9000;
        fastcgi_param SCRIPT_FILENAME $realpath_root$fastcgi_script_name;
        include fastcgi_params;
    }
}
