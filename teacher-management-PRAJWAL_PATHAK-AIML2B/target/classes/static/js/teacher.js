let editId = null;

const form = document.getElementById("form");
const nameInput = document.getElementById("teacherName");
const subjectInput = document.getElementById("teacherSubject");
const submitBtn = document.getElementById("submitBtn");
const table = document.getElementById("table");

/* LOAD */
function loadTeachers() {
    fetch("/api/teachers")
        .then(res => res.json())
        .then(data => {
            table.innerHTML = "";
            data.forEach(t => {
                table.innerHTML += `
                <tr>
                    <td>${t.id}</td>
                    <td>${t.name}</td>
                    <td>${t.subject}</td>
                    <td>
                        <button onclick="editTeacher(${t.id}, '${t.name}', '${t.subject}')">Edit</button>
                        <button onclick="deleteTeacher(${t.id})">Delete</button>
                    </td>
                </tr>`;
            });
        });
}

/* ADD / UPDATE */
form.onsubmit = e => {
    e.preventDefault();

    const teacher = {
        name: nameInput.value,
        subject: subjectInput.value
    };

    let url = "/api/teachers";
    let method = "POST";

    if (editId !== null) {
        url += "/" + editId;
        method = "PUT";
    }

    fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(teacher)
    }).then(() => {
        resetForm();
        loadTeachers();
    });
};

/* EDIT */
function editTeacher(id, name, subject) {
    editId = id;
    nameInput.value = name;
    subjectInput.value = subject;
    submitBtn.innerText = "Update";
}

/* DELETE */
function deleteTeacher(id) {
    fetch("/api/teachers/" + id, { method: "DELETE" })
        .then(() => loadTeachers());
}

/* RESET */
function resetForm() {
    editId = null;
    nameInput.value = "";
    subjectInput.value = "";
    submitBtn.innerText = "Add";
}

/* INIT */
loadTeachers();
