# 🚀 SkillQuest

Платформа микро-обучения и челленджей для развития навыков.

## 📦 Технологии

- **Vue 3** + Composition API (`<script setup>`)
- **Vite 7** - быстрый сборщик
- **Vuetify 3** - Material Design компоненты
- **Pinia** - state management
- **Vue Router** - маршрутизация
- **Sentry** - мониторинг ошибок

## 🗂 Структура проекта

```
src/
├── main.js                    # Точка входа
├── App.vue                    # Корневой компонент
├── router/index.js           # Конфигурация маршрутов
├── stores/
│   ├── auth.js               # Аутентификация
│   ├── challenges.js         # Челленджи и прогресс
│   └── ui.js                 # UI состояние
├── views/                    # Страницы приложения
├── components/               # Переиспользуемые компоненты
├── services/                 # Сервисы (API, localStorage)
└── sentry/                   # Мониторинг ошибок
```

## 🚀 Запуск

```bash
npm install
npm run dev      # Dev сервер на http://localhost:3000
npm run build    # Production сборка
```

## 📱 Страницы

| Маршрут | Описание |
|---------|----------|
| `/` | Лендинг с популярными квестами |
| `/challenges` | Каталог с фильтрами |
| `/challenges/:id` | Детали челленджа |
| `/dashboard` | Личный прогресс |
| `/admin` | Создание квестов |

## 🎨 Особенности

- ✅ Тёмная/светлая тема
- ✅ Адаптивный дизайн
- ✅ localStorage сохранение
- ✅ Streak система
- ✅ Карта навыков
- ✅ CRUD для квестов
- ✅ Sentry мониторинг

## 🔧 Sentry DSN

```
https://71196217cb4f580befd609a7695c06f9@o4510425740017664.ingest.de.sentry.io/4510425741459536
```
