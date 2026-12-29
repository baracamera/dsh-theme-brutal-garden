# Установка на чистом профиле

Профиль DSH — это каталог `%USERPROFILE%\.dsh\profiles\<имя>`: свой `node_modules`,
свой `cordis.patch.yml`, свой состав бандлов и своё окно/GUI. Установка в новый профиль
— единственный способ проверить бандл так, как его увидит человек, который поставил тему
впервые.

## 1. Создать профиль из шаблона

```powershell
dsh theme-test --from-default-profile web --dump-config
```

`--from-default-profile web` копирует свежий шаблон `web` (без ваших настроек),
`--dump-config` печатает дерево и выходит — сервер не поднимается. В
`~\.dsh\profiles\theme-test` появятся `package.json`, `cordis.patch.yml`, `cordis.yml`,
`pnpm-workspace.yaml`; `node_modules` поставится при первом запуске.

## 2. Поставить тему одной командой

```powershell
dsh plugin --profile theme-test add "C:\Users\RB\Work\brutal-garden-DSH\theme"
```

Команда делает **две** вещи, и вторая неочевидна: добавляет зависимость
`"dsh-theme-brutal-garden": "link:C:/…/theme"` **и** вписывает пакет в
`dsh.profile.bundles`. Без записи в `bundles` пакет лежит в `node_modules`, но его
`cordis.patch.yml` не применяется — тема просто не загрузится.

## 3. Поднять и посмотреть

```powershell
dsh theme-test            # поднимет GUI и напечатает URL с токеном
dsh theme-test --no-open  # то же, но без открытия системного браузера
```

URL вида `http://127.0.0.1:3080/?token=…` — открывать нужно вместе с токеном, иначе
хост ответит `dsh web authentication required`.

## 4. Проверить, что применилось

В консоли страницы (или через `dsh_browser_execute`):

```js
const b = getComputedStyle(document.body);
({
  layers: [...document.querySelectorAll('style[data-dsh-plugin]')].map(s => s.dataset.dshLayer),
  bgBase: b.getPropertyValue('--dsw-alias-bg-base').trim(),
  radius: b.getPropertyValue('--dsw-radius-md').trim(),
  shiki:  b.getPropertyValue('--shiki-token-keyword').trim(),
  neutral:b.getPropertyValue('--dsw-static-neutral-bluish-800').trim(),
})
```

Ожидаемое на этом бандле:

| Ключ | Значение | Что доказывает |
|---|---|---|
| `layers` | `["shape","components"]` | оба клиентских чанка доехали |
| `bgBase` | `#f8f4ec` (светлая) / `#211912` (тёмная) | палитра применена (стоковый — другой) |
| `radius` | `0px` | слой формы живой |
| `shiki` | `#2e5cff` (светлая) / `#c2f970` (тёмная) | подсветка кода перекрашена |
| `neutral` | `#42362a` | холодная рампа переложена на тёплую (сток — `#353638`) |

Глазами: тёмный камень, резкие углы, лаймовые акцентные кнопки, у цитаты толстая
линейка. Если видно всё перечисленное — установка чистая.

Тема требует **DSH 0.3.0+** и проверена на **0.4.0-rc.2**: в 0.3.0 загрузчик перешёл на
`<id>/<chunk>` без срезания хвоста `/client`, а имена CSS-модулей сменились с
`_markdown_13jw0_5` на `<hash>_markdown` (см. `SHAPE.md`, `COMPONENTS.md`). В 0.4.x
контракт загрузчика, `ctx.theme` и имена CSS-модулей не менялись; диапазон `engines.dsh`
открыт сверху (`>=0.3.0-rc.1`) и покрывает обе линии и будущие релизы.
После обновления DSH запустите `npm run smoke` (или тот же `scripts/smoke.mjs` через
`$env:DSH_NODE_EXECUTABLE` с `ELECTRON_RUN_AS_NODE=1` для живой проверки установленного
DSH): скрипт проверяет применение слоёв, деградацию без `theme`/`overrideTokens`,
освобождение ресурсов и совместимость с установленной версией DSH.
На 0.2.x новые файлы не зарегистрируются — это ожидаемо, а не поломка установки.

## 5. Убрать за собой

```powershell
Remove-Item -Recurse -Force "$env:USERPROFILE\.dsh\profiles\theme-test"
```

Профиль автономен: удаление каталога не трогает ни `desktop`, ни сам бандл в
`C:\Users\RB\Work\brutal-garden-DSH\theme`.

## Если что-то не применилось

- **Нет `layers`** — пакет не попал в `dsh.profile.bundles` (шаг 2 правил `package.json`
  вручную?) или профиль не перезапускался после установки.
- **Есть только `shape` или только `components`** — не загрузился один чанк: в консоли
  будет `[dsh-theme-brutal-garden] ... did not load; continuing without that layer`.
  Остальные слои теперь применяются независимо; перезапустите приложение, чтобы
  повторить загрузку.
- **Нет палитры, но форма и компоненты на месте** — сервис `theme` или метод
  `overrideTokens` изменился: в консоли будет
  `... continuing without palette override` или `... applied CSS layers only`.
- **Пустые токены** — на странице не наш бандл: проверьте `?token=` в URL.
