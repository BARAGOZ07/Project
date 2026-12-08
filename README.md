# TravelWay

Учебный сайт для демонстрационного поиска авиабилетов.

## Структура репозитория GitHub

```text
Project/
├── index.html
├── css/
│   ├── style.css
│   ├── responsive.css
│   └── animations.css
├── js/
│   ├── main.js
│   ├── menu.js
│   ├── booking.js
│   ├── slider.js
│   └── form.js
├── video/
│   └── video.mp4
├── img/
└── README.md
```

## Публикация через GitHub Pages

Загружайте содержимое этой папки в корень репозитория `Project`, чтобы `index.html` находился непосредственно в корне. Не загружайте папку `TravelWay` целиком как дополнительный вложенный уровень.

В GitHub откройте Settings → Pages → Deploy from a branch → `main` → `/(root)` → Save.

## Запуск локально

Откройте `index.html` в браузере или используйте Live Server в Visual Studio Code.

Поиск билетов демонстрационный: он не подключён к авиакомпаниям и не выполняет покупку билетов. Перед сдачей проверьте работоспособность Formcarry endpoint в `js/form.js`.
