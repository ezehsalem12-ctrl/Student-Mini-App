const nameInput = document.getElementById("name");
const cgpaInput = document.getElementById("cgpa");
const ageInput = document.getElementById("age");

const error = document.getElementById("error");
const display = document.getElementById("display");
const button = document.getElementById("btn");
btn.addEventListener("click", function () {
  const name = nameInput.value;
  const cgpa = cgpaInput.value;
  const age = ageInput.value;

  error.innerHTML = "";
  display.innerHTML = "";

  if (name === "" || cgpa === "" || age === "") {
    error.innerHTML = "All fields are required";
    return;
  }

  display.innerHTML = `your name is ${name} you are ${age} years with the cgpa of ${cgpa}`;
});
