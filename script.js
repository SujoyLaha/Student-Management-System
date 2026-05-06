let selectedRow = null;

// Add Student
function addStudent() {
    let id = document.getElementById("id").value;
    let name = document.getElementById("name").value;
    let age = document.getElementById("age").value;
    let course = document.getElementById("course").value;

    if (id === "" || name === "" || age === "" || course === "") {
        alert("Please fill all fields");
        return;
    }

    let table = document.getElementById("studentTable").getElementsByTagName("tbody")[0];
    let newRow = table.insertRow();

    newRow.insertCell(0).innerHTML = id;
    newRow.insertCell(1).innerHTML = name;
    newRow.insertCell(2).innerHTML = age;
    newRow.insertCell(3).innerHTML = course;

    // Click row to select
    newRow.onclick = function () {
        selectedRow = this;
    };

    clearFields();
}

// Delete Student
function deleteStudent() {
    if (selectedRow === null) {
        alert("Select a row first");
        return;
    }

    selectedRow.remove();
    selectedRow = null;
}

// Clear Fields
function clearFields() {
    document.getElementById("id").value = "";
    document.getElementById("name").value = "";
    document.getElementById("age").value = "";
    document.getElementById("course").value = "";
}