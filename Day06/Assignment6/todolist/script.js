let input = document.getElementById("inputtask");
let taskdiv = document.getElementById("tasks");
let totaltask = document.getElementById("totaltasks");
let totaltasks = 0;
let completed = 0;

function addtask() {
  const input = document.getElementById("inputtask");
  const text = input.value.trim();
  if (!text) return;

  const list = document.getElementById("tasks");

  const li = document.createElement("li");
  ++totaltasks;
  li.className = "task";

  const checkbox = document.createElement("input");
  checkbox.className = "check";
  checkbox.type = "checkbox";
  checkbox.onchange = function () {
    span.style.textDecoration = checkbox.checked ? "line-through" : "none";
    li.style.backgroundColor = checkbox.checked ? "lightblue" : "white";
    updateCounts();
  };

  const span = document.createElement("span");
  span.innerText = text;

  const delBtn = document.createElement("button");
  delBtn.className = "del";
  delBtn.type = "button";
  delBtn.innerText = "X";
  delBtn.onclick = function () {
    li.remove();
    updateCounts();
  };

  li.append(checkbox, span, delBtn);
  list.appendChild(li);

  input.value = "";
  updateCounts();
}

function updateCounts() {
  const allLis = document.querySelectorAll("#tasks li");
  const checkedBoxes = document.querySelectorAll(
    "#tasks input[type='checkbox']:checked",
  );

  document.getElementById("totaltasks").innerText =
    "Total Tasks:" + allLis.length;
  document.getElementById("completedtasks").innerText =
    "Completed:" + checkedBoxes.length;
}
