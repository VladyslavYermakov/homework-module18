const BASE_URL = "http://localhost:3000/students"

let students = [];
let currentStudentID = null;

// Функція для отримання всіх студентів
function getStudents() {
    fetch(`${BASE_URL}`)
        .then(res => res.json())
        .then(data => {
            students = data;
            renderStudents(students);
        })
        .catch(err => console.error("Помилка отримання студентів:", err));
}



// Функція для відображення студентів у таблиці
function renderStudents(students) {
    const tbody = document.querySelector("#students-table tbody");
    tbody.innerHTML = students.map(student => `
        <tr>
            <td>${student.id}</td>
            <td>${student.name}</td>
            <td>${student.age}</td>
            <td>${student.course}</td>
            <td>${student.skills.join(", ")}</td>
            <td>${student.email}</td>
            <td>${student.isEnrolled ? "Записаний" : "Не записаний"}</td>
            <td>
                <button class="update" data-id="${student.id}">Оновити</button>
                <button class="delete" data-id="${student.id}">Видалити</button>
            </td>
        </tr>
    `).join("");
}



// Функція для додавання нового студента
function addStudent(student) {
     fetch(`${BASE_URL}`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(student)
    })
    .then(res => res.json())
    .then(() => getStudents())
    .catch(err => console.error("Помилка додавання студента:", err));
}



// Функція для оновлення студента
function updateStudent(id, updatedData) {
     fetch(`${BASE_URL}/${id}`, {
        method: "PATCH",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(updatedData)
    })
    .then(res => res.json())
    .then(() => getStudents())
    .catch(err => console.error("Помилка оновлення студента:", err));
}



// Функція для видалення студента
function deleteStudent(id) {
     fetch(`${BASE_URL}/${id}`, {
        method: "DELETE"
    })
    .then(() => getStudents())
    .catch(err => console.error("Помилка видалення студента:", err));
}



document.getElementById("get-students-btn").addEventListener("click", getStudents);
document.getElementById("add-student-form").addEventListener("submit", (e) => {
    e.preventDefault();

    const name = document.getElementById("name").value.trim();
    const age = Number(document.getElementById("age").value);
    const course = document.getElementById("course").value.trim();
    const skills = document.getElementById("skills").value.split(",").map(s => s.trim());
    const email = document.getElementById("email").value.trim();
    const isEnrolled = document.getElementById("isEnrolled").checked;

    const studentData = { name, age, course, skills, email, isEnrolled };

    if (currentStudentID) {
        updateStudent(currentStudentID, studentData);
        currentStudentID = null;
    } else {
        addStudent(studentData);
    }

    this.reset();
});

document.querySelector("#students-table tbody").addEventListener("click", (e) => {
    const id = e.target.dataset.id;

    if (e.target.classList.contains("delete")) {
        deleteStudent(id);
    }

    if (e.target.classList.contains("update")) {
        const student = students.find(s => s.id == id);
        document.getElementById("name").value = student.name;
        document.getElementById("age").value = student.age;
        document.getElementById("course").value = student.course;
        document.getElementById("skills").value = student.skills.join(", ");
        document.getElementById("email").value = student.email;
        document.getElementById("isEnrolled").checked = student.isEnrolled;

        currentStudentID = id;
    }
});