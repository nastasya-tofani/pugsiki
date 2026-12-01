// НОВОЕ: данные программы и участников загружаются из отдельного JSON.
async function showStudent() {
    const response = await fetch("student.json");
    if (!response.ok) throw new Error("Файл не найден");
    const data = await response.json();
    document.getElementById("program-title").textContent = data.program.title;
    document.getElementById("program-description").textContent = data.program.description;
    const programLink = document.getElementById("program-url");
    if (data.program.url) programLink.href = data.program.url;
    else programLink.textContent += " — [вставьте ссылку]";
    const container = document.getElementById("people-list");
    // Один цикл создаёт три однотипные карточки. Пустые данные явно отмечены.
    for (const person of data.people) {
        let links = "";
        for (const link of person.links) {
            if (link.url) links += `<p><a href="${link.url}" target="_blank" rel="noopener">${link.title}</a></p>`;
            else links += `<p>${link.title}: [вставьте ссылку]</p>`;
        }
        container.insertAdjacentHTML("beforeend", `
            <div class="col-12 col-md-6 col-lg-4">
                <article class="custom-card p-4 h-100">
                    ${person.photo ? `<img src="${person.photo}" class="person-photo custom-image mb-3" alt="${person.role}">` : `<p>[Вставьте фотографию]</p>`}
                    <h3 class="h5">${person.role}</h3>
                    <p class="fw-bold">${person.name}</p>
                    <p>Почта: ${person.email ? `<a href="mailto:${person.email}">${person.email}</a>` : "[вставьте email]"}</p>
                    ${links}
                </article>
            </div>`);
    }
}
// НОВОЕ: понятное сообщение при ошибке загрузки файла.
showStudent().catch(function () {
    document.getElementById("student-status").textContent = "Не удалось загрузить student.json. Откройте сайт через веб-сервер.";
});
