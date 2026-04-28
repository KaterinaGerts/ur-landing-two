# ur-landing-two
web site

## Локальный запуск (без Docker)

Одна команда поднимает:
- сайт (Vite, порт `5173`)
- Strapi API (порт `1337`)
- админку Strapi (`/admin` на том же порту `1337`)

Команды:

```bash
npm run dev
```

Проверка:
- frontend: [http://localhost:5173](http://localhost:5173)
- strapi admin: [http://localhost:1337/admin](http://localhost:1337/admin)

Остановка:

```bash
# в терминале с запущенным dev
Ctrl + C
```

Для Docker-режима оставлены отдельные команды:

```bash
npm run dev:docker
npm run dev:docker:down
```
