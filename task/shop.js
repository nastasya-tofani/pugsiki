async function sort() {
    let response = await fetch("shop.json");
    let content = await response.json();

    if (document.getElementById("price").checked) {
        content.sort((a, b) => a.price - b.price);
    } else {
        content.sort((a, b) => a.title.localeCompare(b.title));
    }

    let word = document.getElementById("search").value.toLowerCase();
    content = content.filter(product =>
        product.title.toLowerCase().includes(word) ||
        String(product.code).includes(word) ||
        String(product.price).includes(word)
    );

    let node = document.getElementById("node_for_insert");
    node.innerHTML = "";

    for (let product of content) {
        node.innerHTML += `
            <div class="col-md-6 col-lg-4">
                <div class="custom-card p-3 h-100 text-center">
                    <img src="${product.image}" class="shop-image img-fluid rounded" alt="${product.title}">
                    <h5 class="mt-3">${product.title}</h5>
                    <p>Артикул: ${product.code}</p>
                    <p>Цена: ${product.price} руб.</p>
                    <label for="amount_${product.code}">Количество:</label>
                    <input type="number" class="form-control" id="amount_${product.code}" name="amount_${product.code}" value="0" min="0">
                </div>
            </div>`;
    }
}

sort();
