# Медиа проектов: как снимать видео и скриншоты

Все видео и скриншоты в `public/projects/` снимаются **одним скриптом**
`scripts/record-media.mjs`, чтобы выглядели одинаково. Руками или другим
способом не записывать: так видео и начинали подлагивать (переменная частота
кадров 34–45 fps у записей до декабря 2026).

## Один раз на машине

```bash
npm install                     # playwright уже в devDependencies
npx playwright install chromium # браузер для записи
```

Нужен `ffmpeg` в PATH (на Windows: `winget install Gyan.FFmpeg`).

## Команды

```bash
node scripts/record-media.mjs list        # что можно снять
node scripts/record-media.mjs soucampus   # одно видео
node scripts/record-media.mjs videos      # все видео
node scripts/record-media.mjs shots       # скриншоты SouCampus для кейса
node scripts/record-media.mjs all         # всё
# --best: медленный пресет x264, файл меньше при том же качестве
```

Файлы ложатся сразу на место с прежними именами (`<name>-hd.mp4`,
`<name>-hd-poster.webp`, `soucampus-<page>.webp`), поэтому `content/site.ts`
трогать не нужно, если не поменялся сюжет видео (тогда поправить `alt`).

## Параметры (одинаковые для всех)

| Что | Значение |
|---|---|
| Размер | 1920×1200 (16:10), deviceScaleFactor 1, без полос прокрутки |
| Тема | тёмная: `prefers-color-scheme: dark` + ключ темы сайта (SouCampus: `localStorage.theme = "dark"`). Сайт без тёмной темы (Crossdesk, proceedit.shop) пишется как есть |
| Кадры | ровно **60 fps**, постоянная частота. Каждый кадр — отдельный скриншот; часы страницы (Date, таймеры, requestAnimationFrame) сдвигаются ровно на 1/60 с между кадрами, CSS-анимации замедляются под скорость записи |
| Предзагрузка | до записи страница прокручивается до конца, ленивые картинки грузятся сразу, ждём все `<img>` и `networkidle`; плавная прокрутка сайта выключена |
| Прокрутка | плавная (ease-in-out), шаги и паузы — в `VIDEOS` в скрипте: пауза 1–3 с в начале и в конце, участок прокрутки 5–6 с |
| Длина | 18–32 с |
| Кодек | H.264 (libx264), `-preset veryfast` (или `slow` с `--best`), `-crf 18`, `yuv420p`, `+faststart`, без звука |
| Постер | первый кадр, WebP quality 92 |
| Скриншоты | видимое окно 1920×1200, WebP quality 92 |

## Сюжеты

| Видео | Что показывает |
|---|---|
| `soucampus-hd` | главная SouCampus с последними проектами, потом карусель портфолио |
| `minecraft-hd` | портфолио soucampus.online: карусель избранного и вниз по постройкам |
| `crossdesk-hd` | анимированный лендинг Crossdesk |
| `proceedit-hd` | лендинг proceedit.shop (на 05.12.2026 сайт не отвечает по HTTPS, осталось старое видео; скрипт пропускает недоступный сайт и не трогает его файл) |

Поменять сюжет — поправить шаги в `VIDEOS` (`hold`, `scroll`, `scrollTo`,
`goto`) и `alt` у видео в `content/site.ts`.

## После записи

1. Посмотреть каждое видео целиком: нет ли баннеров cookies, пустых картинок,
   светлой темы там, где ждали тёмную.
2. `ffprobe -v error -select_streams v:0 -show_entries stream=avg_frame_rate public/projects/<name>-hd.mp4`
   должно дать `60/1`.
3. `npm run build`, открыть карточки на `/e`, `/p`, `/f`, `/s`.
4. Коммит: «Re-record <name> with scripts/record-media.mjs».
