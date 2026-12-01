async function showStudent() {
    let response = await fetch("student.json");
    let data = await response.json();

    document.getElementById("program-title").textContent = data.program.title;
    document.getElementById("program-description").textContent = data.program.description;
    document.getElementById("program-url").href = data.program.url;

    let node = document.getElementById("people-list");
    for (let person of data.people) {
        let links = "";
        for (let link of person.links) {
            links += `<p><a href="${link.url}" target="_blank" rel="noopener">${link.title}</a></p>`;
        }

        let email = "Не указана";
        if (person.email) {
            email = `<a href="mailto:${person.email}">${person.email}</a>`;
        }

        node.innerHTML += `
            <div class="col-md-6 col-lg-4">
                <div class="custom-card p-3 h-100">
                    <img src="${person.photo}" class="person-photo img-fluid rounded mb-3" alt="${person.role}">
                    <h3 class="h5">${person.role}</h3>
                    <p class="fw-bold">${person.name}</p>
                    <p>Почта: ${email}</p>
                    ${links}
                </div>
            </div>`;
    }
}

showStudent();
