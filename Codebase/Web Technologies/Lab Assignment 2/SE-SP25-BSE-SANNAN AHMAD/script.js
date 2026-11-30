var editingrow = null;

var nameinput = document.getElementById("name");
var male = document.getElementById("male");
var female = document.getElementById("female");
var ageinput = document.getElementById("age");
var city = document.getElementById("city");
var resetbtn = document.getElementById("resetbtn");
var addbtn = document.getElementById("addbtn");
var updatebtn = document.getElementById("updatebtn");
var tbody = document.getElementById("personsBody");

function getgender() {
    if (male.checked) {
        return "Male";
    }
    return "Female";
}

function resetform() {
    nameinput.value = "";
    male.checked = true;
    ageinput.value = "";
    city.value = "Faisalabad";
    addbtn.disabled = false;
    updatebtn.disabled = true;
    editingrow = null;
}

function checkinput() {
    if (nameinput.value == "" || ageinput.value == "") {
        alert("Please fill all the fields");
        return false;
    }
    return true;
}

function addperson() {
    if (checkinput() == false) {
        return;
    }
    var row = tbody.insertRow();
    row.insertCell(0).innerText = nameinput.value;
    row.insertCell(1).innerText = getgender();
    row.insertCell(2).innerText = ageinput.value;
    row.insertCell(3).innerText = city.value;
    row.insertCell(4).innerHTML = '<a href="#" onclick="editperson(this)">Update</a> / <a href="#" onclick="removeperson(this)">Remove</a>';
    alert(`Added ${nameinput.value}`);
    resetform();
}

function editperson(link) {
    editingrow = link.parentNode.parentNode;
    nameinput.value = editingrow.cells[0].innerText;
    if (editingrow.cells[1].innerText == "Male") {
        male.checked = true;
    } else {
        female.checked = true;
    }
    ageinput.value = editingrow.cells[2].innerText;
    city.value = editingrow.cells[3].innerText;
    addbtn.disabled = true;
    updatebtn.disabled = false;
}

function updateperson() {
    if (checkinput() == false) {
        return;
    }
    editingrow.cells[0].innerText = nameinput.value;
    editingrow.cells[1].innerText = getgender();
    editingrow.cells[2].innerText = ageinput.value;
    editingrow.cells[3].innerText = city.value;
    resetform();
    alert(`Updated ${nameinput.value}`);
}

function removeperson(link) {
    var row = link.parentNode.parentNode;
    if (row == editingrow) {
        resetform();
    }
    row.remove();
}

addbtn.onclick = addperson;
updatebtn.onclick = updateperson;
resetbtn.onclick = resetform;