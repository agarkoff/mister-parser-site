# mister-parser.ru — сайт-портфолио

Статический сайт-портфолио и каталог парсеров. Собран по открытым данным GitHub (`agarkoff`),
self-hosted Git (`git.mister-parser.ru`) и локальным проектам. Персональные контакты и приватные
данные не публикуются.

## Структура

- `index.html` — главная страница: обо мне, опыт, проекты, стек, блок парсеров.
- `parsers.html` — каталог из 1 606 парсеров с поиском и копированием названия.
- `assets/css/style.css` — оформление, тёмная и светлая темы.
- `assets/js/app.js` — тема, меню, анимации появления, счётчики, фильтр проектов.
- `assets/js/parsers.js` — поиск и рендер каталога парсеров.
- `assets/parsers.json` — список парсеров из старого каталога.
- `Dockerfile`, `nginx.conf` — сборка образа и раздача статики через nginx.

## Локальный запуск

```powershell
python -m http.server 8000
# открыть http://localhost:8000/
```

Или через Docker:

```powershell
docker build -t mister-parser-site .
docker run --rm -p 8080:80 mister-parser-site
```

## Деплой

Основной вариант — **GitHub Pages** из публичного репозитория `https://github.com/agarkoff/mister-parser-site`
(ветка `master`, файл `CNAME` с доменом `mister-parser.ru`).

DNS для apex-домена `mister-parser.ru` (A-записи):

```
185.199.108.153
185.199.109.153
185.199.110.153
185.199.111.153
```

Для `www` — CNAME `www` → `agarkoff.github.io`.

Запасной вариант — контейнер `mister-parser-site` на Dockhost, собранный из
`https://git.mister-parser.ru/root/mister-parser-site.git` (использовался до переезда на GitHub Pages).
