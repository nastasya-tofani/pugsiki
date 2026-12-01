// Загрузка товаров из JSON-файла.
async function sort() {

    let response = await fetch("shop.json");
    let content = await response.json();

    // Сортировка товаров по цене или названию.
    if (document.getElementById("price").checked) {
        content.sort((a, b) => a.price - b.price);
    } else {
        content.sort((a, b) => a.title.localeCompare(b.title));
    }

    // Поиск товаров по названию, артикулу и цене.
    let word = document.getElementById("search").value.toLowerCase();

    content = content.filter(product =>
        product.title.toLowerCase().includes(word) ||
        String(product.code).toLowerCase().includes(word) ||
        String(product.price).includes(word)
    );

    // Очищаем контейнер перед выводом товаров.
    let node = document.getElementById("node_for_insert");
    node.innerHTML = "";

    // Создаём карточки товаров из JSON.
    for (let product of content) {

        node.innerHTML += `
            <div class="shop-card custom-card d-flex flex-column p-3">

                <img src="${product.image}"
                     class="shop-image custom-image align-self-center"
                     alt="${product.title}">

                <h5 class="mt-3">${product.title}</h5>

                <!-- ИСПРАВЛЕНО: выводим только поля, которые есть в JSON. -->

                <p>Артикул: ${product.code}</p>

                <p>Цена: ${product.price} руб.</p>

                <div class="mt-auto">
                    <label for="amount_${product.code}">Количество:</label>

                    <input class="form-control w-50"
                           type="number"
                           id="amount_${product.code}"
                           name="amount_${product.code}"
                           value="0"
                           min="0">
                </div>

            </div>
        `;
    }
}

// Отображаем товары при открытии страницы.
sort();
