// Загрузка данных из JSON, как в примере магазина.
async function showStudent() {
    let response = await fetch("student.json");
    let content = await response.text();
    let data = JSON.parse(content);

    document.getElementById("program-title").textContent = data.program.title;
    document.getElementById("program-description").textContent = data.program.description;
    document.getElementById("program-url").href = data.program.url;
    let container = document.getElementById("people-list");
    container.innerHTML = "";

    // Перебор участников и их ссылок.
    for (let key in data.people) {
        let person = data.people[key];
        let links = "";
        for (let i in person.links) {
            let link = person.links[i];
            if (link.url) {
                links += `<p><a href="${link.url}" target="_blank" rel="noopener">${link.title}</a></p>`;
            } else {
                links += `<p>${link.title}: [вставьте ссылку]</p>`;
            }
        }
        let email = "[вставьте email]";
        if (person.email && person.email != "-") {
            email = `<a href="mailto:${person.email}">${person.email}</a>`;
        }

        // Добавляем карточку в контейнер.
        container.innerHTML += `
            <div class="col-12 col-md-6 col-lg-4">
                <article class="custom-card p-4 h-100">
                    <img src="${person.photo}" class="person-photo custom-image mb-3" alt="${person.role}">
                    <h3 class="h5">${person.role}</h3>
                    <p class="fw-bold">${person.name}</p>
                    <p>Почта: ${email}</p>
                    ${links}
                </article>
            </div>`;
    }
}

showStudent();
