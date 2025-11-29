const form = document.getElementById("loginForm");
const username = document.getElementById("username");
const password = document.getElementById("password");
const userError = document.getElementById("userError");
const passError = document.getElementById("passError");
const result = document.getElementById("result");

form.addEventListener("submit", function (event) {
  event.preventDefault();

  let isValid = true;
  userError.textContent = "";
  passError.textContent = "";
  username.classList.remove("error-border");
  password.classList.remove("error-border");
  result.textContent = "";

  if (username.value.trim() === "") {
    userError.textContent = "Username cannot be empty.";
    username.classList.add("error-border");
    isValid = false;
  }

  if (password.value.length < 6) {
    passError.textContent = "Password must be at least 6 characters.";
    password.classList.add("error-border");
    isValid = false;
  }

  if (!isValid) {
    username.value = "";
    password.value = "";
    result.textContent = "Invalid credentials. Please try again.";
    result.style.color = "red";
    return;
  }

  result.style.color = "green";
  result.textContent = `Welcome, ${username.value}!`;

  username.value = "";
  password.value = "";
});
