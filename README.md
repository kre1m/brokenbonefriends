# BROKEN BONE FRIENDS — Сайт

## Структура проекта

```
bbf/
├── index.html
├── css/
│   └── style.css
├── js/
│   ├── products.js   ← данные товаров
│   └── main.js       ← логика сайта
└── img/
    ├── logo-icon.png         ← иконка логотипа (медвежонок)
    ├── logo-text.png         ← текст "BBF"
    ├── hero-photo.jpg        ← фото для главного экрана (человек в худи)
    ├── cart-icon.png         ← иконка корзины (опционально)
    ├── placeholder.jpg       ← заглушка для товаров без фото
    └── products/
        ├── tshirt-1-front.jpg
        ├── tshirt-1-back.jpg
        ├── tshirt-1-model.jpg
        ├── hoodie-1-front.jpg
        ├── hoodie-1-back.jpg
        ├── pants-1-front.jpg
        ├── pants-1-side.jpg
        ├── cap-1-front.jpg
        ├── cap-1-side.jpg
        └── keychain-1.jpg
```

## Как добавить фотографии

1. Скопируйте все фотографии в папку `img/` согласно схеме выше.
2. Если хотите изменить пути или добавить новые товары — откройте `js/products.js`.

## Добавление нового товара

В файле `js/products.js` добавьте новый объект в массив `PRODUCTS`:

```js
{
  id: 6,                          // уникальный ID
  name: "НАЗВАНИЕ ТОВАРА",
  price: 5000,                    // цена в рублях
  cat: "tshirts",                 // категория: tshirts | hoodies | pants | headwear | other
  imgs: [
    "img/products/my-photo.jpg",  // первое фото — обложка карточки
    "img/products/my-photo-2.jpg" // дополнительные фото в модалке
  ],
  sizes: ["XS", "S", "M", "L", "XL"], // или ["ONE SIZE"]
  desc: "Описание товара."
}
```

## Функциональность

- **Главный экран**: бегущая строка, кнопка SHOP NOW с анимацией
- **Магазин**: фильтрация по категориям, крутящийся бейдж
- **Карточка товара**: галерея, выбор нескольких размеров, кнопка с анимацией sweep
- **Корзина**: добавление/удаление товаров, количество, итого, кнопка оформления
