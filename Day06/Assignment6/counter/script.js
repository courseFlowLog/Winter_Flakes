let counter = 0;

function increment() {
  let label = document.getElementById("counter");
  label.innerText = ++counter;
  if (counter > 0) {
    label.style.color = "green";
  } else if (counter == 0) {
    label.style.color = "black";
  }
}

function decrement() {
  let label = document.getElementById("counter");
  label.innerText = --counter;
  if (counter < 0) {
    label.style.color = "red";
  } else if (counter == 0) {
    label.style.color = "black";
  }
}

function reset() {
  let label = document.getElementById("counter");
  label.innerText = 0;
  counter = 0;
  label.style.color = "black";
}
