# Деплой и план отката (минимальный)

## Бэкапы перед деплоем

1. База данных (MySQL пример):
   - Экспорт: `mysqldump -u user -p database > backups/db-$(date +%F-%T).sql`
   - Хранить в удалённом S3 или другом хранилище.
2. Файловое хранилище:
   - Теги/снимки каталога `storage` и `public/uploads`:
     - `tar -czf backups/storage-$(date +%F-%T).tar.gz storage public/uploads`
3. Артефакты сборки (frontend):
   - Сохранить `mix-manifest.json` и сборку `public/js`, `public/css`.

## Процесс деплоя

1. Заблокировать сайт (maintenance mode):
   - `php artisan down` (опционально, если downtime допустим).
2. Получить код (pull/tag) и установить зависимости:
   - `composer install --no-dev --prefer-dist --optimize-autoloader`
   - `npm ci && npm run production`
3. Выполнить миграции на staging перед production.
4. Выполнить `php artisan migrate --force` (production).
5. Очистить/кешировать конфиги и маршруты:
   - `php artisan config:cache && php artisan route:cache && php artisan view:cache`
6. Выключить maintenance: `php artisan up`.

## План отката (Rollback)

1. Остановка действий: вернуть maintenance mode:
   - `php artisan down`
2. Восстановление БД из бэкапа:
   - `mysql -u user -p database < backups/db-YYYY-MM-DD-HHMMSS.sql`
3. Деплой предыдущего релиза:
   - Развернуть ранее сохранённый артефакт/тег.
4. Восстановление файлового хранилища из архива.
5. Очистить кеши и выйти из maintenance.

## Проверки после отката

- Проверить логи приложения (`storage/logs`) и веб-сервера.
- Проверить очередь (`php artisan queue:restart`) и фоновые задачи.

## Рекомендации

- Автоматизировать бэкапы и хранить их минимум 7-14 дней.
- Протестировать процедуру восстановления на staging.
- Хранить скрипт отката и инструкции в репозитории (этот файл).
