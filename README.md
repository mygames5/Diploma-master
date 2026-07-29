👟 Bosa Noga

Дипломный проект курса «React-разработчик» (Нетология) — одностраничное приложение интернет-магазина обуви.

Каталог товаров фильтруется по категориям и поисковому запросу, товары можно добавить в корзину и оформить заказ. Все данные отдаёт собственный бэкенд на Koa.

Превью
<img src="https://j.gifs.com/lxGWW7.gif" height="350" width="640" /> <img src="https://j.gifs.com/3QWmm4.gif" height="350" width="640" />
Функционал
🏠 Главная страница с хитами продаж
📦 Каталог товаров с фильтром по категориям
🔍 Поиск по каталогу
📄 Страница отдельного товара с выбором размера
🛒 Добавление и удаление товаров из корзины
✅ Оформление заказа с валидацией контактных данных
📱 Адаптивная вёрстка
🚫 Страница 404 для несуществующих маршрутов
Технологии

Frontend

React 19
Redux Toolkit + React Redux
React Router v6
Bootstrap (стили)
Create React App

Backend

Node.js
Koa + koa-router
koa2-cors, koa-body

Тестирование и качество кода

Jest + React Testing Library
ESLint (Airbnb config)
Структура проекта
diploma__netologia-ra-master/
├── backend/              # мок-сервер на Koa
│   ├── data/             # категории и товары (JSON)
│   ├── api.rest          # примеры запросов к API
│   └── server.js
├── public/
├── src/
│   ├── components/       # React-компоненты
│   ├── slices/           # Redux Toolkit слайсы (catalog, sales, details, search, cart)
│   ├── store/            # конфигурация Redux-стора
│   ├── App.js
│   └── index.js
└── .env                  # адрес API (REACT_APP_API_ENDPOINT)
Установка и запуск
1. Клонируем репозиторий и ставим зависимости
bash
git clone <ссылка-на-репозиторий>
cd diploma__netologia-ra-master

# зависимости фронтенда
npm install

# зависимости бэкенда
cd backend
npm install
cd ..
2. Настраиваем адрес API

В файле .env в корне проекта укажите адрес бэкенда:

env
REACT_APP_API_ENDPOINT='http://localhost:7070/api'

По умолчанию используется адрес развёрнутого на Render бэкенда — для локальной разработки удобнее указать localhost, чтобы не зависеть от пробуждения сервера на бесплатном тарифе.

3. Запускаем бэкенд
bash
cd backend
npm start

Сервер поднимется на http://localhost:7070.

4. Запускаем фронтенд

В отдельном терминале, из корня проекта:

bash
npm start

Приложение откроется на http://localhost:3000.

API
Метод	Эндпоинт	Описание
GET	/api/top-sales	Хиты продаж
GET	/api/categories	Список категорий
GET	/api/items	Список товаров (categoryId, q, offset)
GET	/api/items/:id	Товар по id
POST	/api/order	Оформление заказа (owner: { phone, address }, items)

Примеры запросов есть в backend/api.rest.

⚠️ Бэкенд специально с шансом ~20% отдаёт ошибку с задержкой 1–10 секунд — это сделано для проверки обработки ошибок и состояний загрузки на фронтенде.

Скрипты
Команда	Что делает
npm start	Запуск фронтенда в режиме разработки
npm run build	Сборка production-версии
npm test	Запуск тестов
npm run eject	Извлечение конфигурации CRA
Автор

Проект выполнен в рамках дипломной работы курса «React-разработчик» на платформе Нетология.
