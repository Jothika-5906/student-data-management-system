let students = JSON.parse(localStorage.getItem("students")) || [];

function saveData() {
  localStorage.setItem("students", JSON.stringify(students));
}

function displayStudents(data = students) {
  let table = document.getElementById("studentTable");
  table.innerHTML = "";

  data.forEach((s, index) => {
    table.innerHTML += `
      <tr>
        <td>${s.name}</td>
        <td>${s.regno}</td>
        <td>${s.dept}</td>
        <td class="actions">
          <button onclick="editStudent(${index})">Edit</button>
          <button class="delete" onclick="deleteStudent(${index})">Delete</button>
        </td>
      </tr>
    `;
  });
}

function addStudent() {
  let name = document.getElementById("name").value;
  let regno = document.getElementById("regno").value;
  let dept = document.getElementById("dept").value;

  if (!name || !regno || !dept) {
    alert("Fill all fields");
    return;
  }

  students.push({ name, regno, dept });
  saveData();
  displayStudents();

  document.getElementById("name").value = "";
  document.getElementById("regno").value = "";
  document.getElementById("dept").value = "";
}

function deleteStudent(index) {
  students.splice(index, 1);
  saveData();
  displayStudents();
}

function editStudent(index) {
  let s = students[index];

  let name = prompt("Edit Name", s.name);
  let regno = prompt("Edit Reg No", s.regno);
  let dept = prompt("Edit Department", s.dept);

  if (name && regno && dept) {
    students[index] = { name, regno, dept };
    saveData();
    displayStudents();
  }
}

function searchStudent() {
  let query = document.getElementById("search").value.toLowerCase();

  let filtered = students.filter(s =>
    s.name.toLowerCase().includes(query) ||
    s.regno.toLowerCase().includes(query) ||
    s.dept.toLowerCase().includes(query)
  );

  displayStudents(filtered);
}

/* 📥 CSV IMPORT */
function importCSV() {
  let file = document.getElementById("fileInput").files[0];

  if (!file) {
    alert("Select a CSV file");
    return;
  }

  let reader = new FileReader();

  reader.onload = function(e) {
    let lines = e.target.result.split("\n");

    lines.forEach(line => {
      let [name, regno, dept] = line.split(",");

      if (name && regno && dept) {
        students.push({
          name: name.trim(),
          regno: regno.trim(),
          dept: dept.trim()
        });
      }
    });

    saveData();
    displayStudents();
    alert("Batch import successful!");
  };

  reader.readAsText(file);
}

/* Initial load */
displayStudents();