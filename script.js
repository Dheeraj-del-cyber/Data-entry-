let data = JSON.parse(localStorage.getItem("records")) || [];
let editIndex = null;

function displayData() {
  const tableBody = document.getElementById("tableBody");
  tableBody.innerHTML = "";

  data.forEach((item, index) => {
    let statusClass = item.completed ? "statusBox completed" : "statusBox";
    let statusText = item.completed ? "✔ Completed" : "Pending";

    let row = `
      <tr>
        <td>${item.name}</td>
        <td>${item.amount}</td>
        <td>
          <span class="${statusClass}" onclick="toggleStatus(${index})">
            ${statusText}
          </span>
        </td>
        <td>
          <button class="action-btn edit" onclick="editData(${index})">✏️</button>
          <button class="action-btn delete" onclick="deleteData(${index})">🗑️</button>
        </td>
      </tr>`;
    tableBody.innerHTML += row;
  });
}

function addData() {
  let name = document.getElementById("name").value.trim();
  let amount = document.getElementById("amount").value.trim();

  if (name === "" || amount === "") {
    alert("Please enter both fields");
    return;
  }

  if (editIndex === null) {
    data.push({ name, amount, completed: false });
  } else {
    data[editIndex] = { name, amount, completed: data[editIndex].completed };
    editIndex = null;
  }

  localStorage.setItem("records", JSON.stringify(data));
  displayData();

  document.getElementById("name").value = "";
  document.getElementById("amount").value = "";
  document.getElementById("name").focus();
}

// Edit
function editData(index) {
  document.getElementById("name").value = data[index].name;
  document.getElementById("amount").value = data[index].amount;
  editIndex = index;
  document.getElementById("name").focus();
}

// Delete
function deleteData(index) {
  data.splice(index, 1);
  localStorage.setItem("records", JSON.stringify(data));
  displayData();
}

// Status Toggle
function toggleStatus(index){
  data[index].completed = !data[index].completed;
  localStorage.setItem("records", JSON.stringify(data));
  displayData();
}

// ENTER FLOW
document.getElementById("name").addEventListener("keydown", function(e){
  if(e.key === "Enter"){
    e.preventDefault();
    document.getElementById("amount").focus();
  }
});

document.getElementById("amount").addEventListener("keydown", function(e){
  if(e.key === "Enter"){
    e.preventDefault();
    addData();
  }
});

// Search
document.getElementById("search").addEventListener("keyup", function () {
  let searchValue = this.value.toLowerCase();
  const rows = document.querySelectorAll("#tableBody tr");

  rows.forEach(row => {
    let nameCol = row.children[0].textContent.toLowerCase();
    row.style.display = nameCol.includes(searchValue) ? "" : "none";
  });
});

displayData();