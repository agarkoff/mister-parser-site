# mister-parser.ru — сайт-портфолио

Статический сайт-портфолио. Собран по открытым данным GitHub (`agarkoff`),
self-hosted Git (`git.mister-parser.ru`) и локальным проектам. Персональные контакты и приватные
данные не публикуются.

## Структура

- `index.html` — главная: кратко о себе, опыт, проекты, стек, парсеры и утилиты.
- `parsers.html` — редирект на раздел `index.html#parsers` (старая ссылка).
- `assets/css/style.css` — оформление, светлая и тёмная темы.
- `assets/js/app.js` — переключатель темы, мобильное меню, фильтр проектов.
- `Dockerfile`, `nginx.conf` — запасной вариант сборки образа для Dockhost.

## Локальный запуск

```powershell
python -m http.server 8000
# открыть http://localhost:8000/
```

## Деплой

Основной вариант — **GitHub Pages** из публичного репозитория
`https://github.com/agarkoff/mister-parser-site` (ветка `master`, файл `CNAME` с доменом
`mister-parser.ru`, `.nojekyll`).

DNS для apex-домена `mister-parser.ru` (A-записи):

```
185.199.108.153
185.199.109.153
185.199.110.153
185.199.111.153
```

Для `www` — CNAME `www` → `agarkoff.github.io`.

Запасной вариант — контейнер `mister-parser-site` на Dockhost, собранный из
`https://git.mister-parser.ru/root/mister-parser-site.git`.
