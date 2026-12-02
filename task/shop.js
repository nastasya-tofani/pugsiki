// Выбор сортировки по примеру преподавателя.
function sort() {
    if (document.getElementById("price").checked) {
        getResponce();
    } else {
        getResponce1();
    }
}

function search() {
    sort();
}

// Загрузка JSON и сортировка по цене.
async function getResponce() {
    let response = await fetch("shop.json");
    let content = await response.text();
    content = JSON.parse(content);
    content.sort((a, b) => a.price - b.price);
    showProducts(content);
}

// Сортировка по названию.
async function getResponce1() {
    let response = await fetch("shop.json");
    let content = await response.text();
    content = JSON.parse(content);
    content.sort((a, b) => {
        let nameA = a.title.toUpperCase();
        let nameB = b.title.toUpperCase();
        if (nameA < nameB) return -1;
        if (nameA > nameB) return 1;
        return 0;
    });
    showProducts(content);
}

// Общая функция вывода карточек.
function showProducts(content) {
    let word = document.getElementById("search").value.toLowerCase();
    let content_filter = content.filter(product =>
        product.title.toLowerCase().includes(word) ||
        product.code.toLowerCase().includes(word) ||
        product.price.toString().includes(word)
    );
    let node_for_insert = document.getElementById("node_for_insert");
    node_for_insert.innerHTML = "";
    for (let key in content_filter) {
        let product = content_filter[key];
        node_for_insert.innerHTML += `
            <div class="shop-card custom-card d-flex flex-column p-3">
                <img src="${product.image}" class="shop-image custom-image align-self-center" alt="${product.title}">
                <h5 class="mt-3">${product.title}</h5>
                <p>Артикул: ${product.code}</p>
                <p>Цена: ${product.price} руб.</p>
                <div class="mt-auto">
                    <label for="amount_${product.code}">Количество:</label>
                    <input class="form-control w-50" type="number" id="amount_${product.code}" name="amount_${product.code}" value="0" min="0">
                </div>
            </div>`;
    }
}

sort();
