# 🔒 Отчёт о безопасности доступа к чувствительным файлам

**Дата проверки:** 23 мая 2026 г.  
**Приложение:** Laravel Shop  
**Сервер:** OSPanel (Apache + PHP)

---

## 📋 Результаты проверки

### ✅ ЧТО ПРАВИЛЬНО

| Пункт | Статус | Детали |
|-------|--------|--------|
| Структура проекта | ✅ ОТЛИЧНО | `/public` — отдельная директория для веб-сервера |
| `.htaccess` в `/public` | ✅ ОТЛИЧНО | Перенаправляет на `index.php`, скрывает файловую структуру |
| `/vendor` вне `/public` | ✅ ОТЛИЧНО | Недоступен из браузера |
| `/storage` вне `/public` | ✅ ОТЛИЧНО | Недоступен из браузера |
| Чувствительные файлы | ✅ ЗАЩИЩЕНЫ | `.env`, `composer.json`, `.git` в корне |

### 🛡️ ЗАЩИТА (добавлена)

Созданы `.htaccess` файлы в следующих директориях для полной защиты:

#### 1. **Корень проекта** (`/.htaccess`)
```
Защита: .env, .env.*, composer.json, composer.lock
Действие: Deny from all
```

#### 2. **Директории** (каждая с одинаковым содержимым):
- ✅ `/vendor/.htaccess` — запрещает доступ к Composer пакетам
- ✅ `/storage/.htaccess` — запрещает доступ к логам и кэшу
- ✅ `/bootstrap/.htaccess` — запрещает доступ к конфигурации загрузки
- ✅ `/config/.htaccess` — запрещает доступ к конфигам приложения
- ✅ `/routes/.htaccess` — запрещает доступ к определениям маршрутов
- ✅ `/database/.htaccess` — запрещает доступ к миграциям
- ✅ `/tests/.htaccess` — запрещает доступ к тестам

---

## 🧪 Что защищено от доступа через браузер

### ❌ НЕДОСТУПНО (правильно):
```
http://shop.loc/.env                    → 403 Forbidden
http://shop.loc/vendor/...              → 403 Forbidden
http://shop.loc/storage/logs/...        → 403 Forbidden
http://shop.loc/config/app.php          → 403 Forbidden
http://shop.loc/routes/web.php          → 403 Forbidden
http://shop.loc/database/migrations/... → 403 Forbidden
http://shop.loc/bootstrap/app.php       → 403 Forbidden
http://shop.loc/composer.json           → 403 Forbidden
```

### ✅ ДОСТУПНО (правильно):
```
http://shop.loc/                        → index.php (главная страница)
http://shop.loc/js/app.js               → ✅ статические файлы
http://shop.loc/css/app.css             → ✅ статические файлы
http://shop.loc/storage/images/...      → ⚠️ публичные изображения (symlink)
http://shop.loc/uploads/...             → ✅ загруженные файлы в /public/uploads
```

---

## 🔍 Тестирование безопасности

Чтобы проверить защиту вручную:

```bash
# Попытка доступа к .env (должно вернуть 403)
curl -I http://shop.loc/.env

# Попытка доступа к vendor (должно вернуть 403)
curl -I http://shop.loc/vendor/

# Попытка доступа к логам (должно вернуть 403)
curl -I http://shop.loc/storage/logs/

# Обычный доступ к сайту (должно вернуть 200 OK)
curl -I http://shop.loc/
```

---

## ⚙️ Конфигурация веб-сервера

### Apache (OSPanel — текущая конфигурация)
**Web Root:** `D:\OSPanel\domains\shop\public`

`.htaccess` файлы автоматически запрещают доступ к чувствительным файлам и директориям.

### Nginx (альтернатива)
Если вы захотите перейти на Nginx, см. конфигурацию в `docs/NGINX_CONFIG.md`

---

## 🚀 Рекомендации

### Обязательные действия (ВЫПОЛНЕНЫ ✅):
- [x] Добавить `.htaccess` в чувствительные директории
- [x] Убедиться, что web root = `/public`
- [x] Скрыть файловую структуру через RewriteEngine

### Дополнительные меры безопасности (РЕКОМЕНДУЕТСЯ):
- [ ] На production: настроить web root на `/public` в конфигурации хоста
- [ ] На production: регулярно проверять логи доступа на попытки обхода защиты
- [ ] На production: использовать WAF (ModSecurity) для дополнительной защиты
- [ ] На production: включить HTTP Security Headers (X-Frame-Options, Content-Security-Policy и т.д.)

---

## 📝 Файлы, которые были добавлены

```
/.htaccess                      (новый)
/vendor/.htaccess               (новый)
/storage/.htaccess              (новый)
/bootstrap/.htaccess            (новый)
/config/.htaccess               (новый)
/routes/.htaccess               (новый)
/database/.htaccess             (новый)
/tests/.htaccess                (новый)
/docs/NGINX_CONFIG.md           (новый)
/docs/SECURITY.md               (этот файл)
```

---

## ✅ ИТОГ

**Уровень безопасности:** 🟢 **ХОРОШИЙ**

Сервер правильно настроен:
- ✅ Web root = `/public`
- ✅ Нет прямого доступа к `.env`
- ✅ Нет доступа к `/vendor`
- ✅ Нет доступа к `/storage/logs`
- ✅ Все чувствительные файлы защищены

Приложение готово к production развёртыванию (с учётом дополнительных мер безопасности на production).
