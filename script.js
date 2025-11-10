// Switch between Login and Signup forms
function toggleForm(type) {
  const loginForm = document.getElementById("loginForm");
  const signupForm = document.getElementById("signupForm");
  const title = document.getElementById("formTitle");
  const msg = document.getElementById("message");
  msg.textContent = "";

  if (type === "signup") {
    loginForm.style.display = "none";
    signupForm.style.display = "block";
    title.textContent = "Sign Up";
  } else {
    signupForm.style.display = "none";
    loginForm.style.display = "block";
    title.textContent = "Login";
  }
}

// ---------------------- SIGNUP -------------------------
function signup() {
  const name = document.getElementById("signupName").value;
  const email = document.getElementById("signupEmail").value;
  const password = document.getElementById("signupPassword").value;
  const msg = document.getElementById("message");

  if (!name || !email || !password) {
    msg.textContent = "All fields are required!";
    msg.style.color = "red";
    return;
  }

  // Fetch existing users from localStorage
  let users = JSON.parse(localStorage.getItem("users")) || [];

  // Check if email already exists
  const existingUser = users.find(user => user.email === email);
  if (existingUser) {
    msg.textContent = "Email already registered!";
    msg.style.color = "red";
    return;
  }

  // Add new user
  users.push({ name, email, password });
  localStorage.setItem("users", JSON.stringify(users));

  msg.textContent = "Signup successful! Please login.";
  msg.style.color = "green";

  // Reset fields and switch to login
  document.getElementById("signupName").value = "";
  document.getElementById("signupEmail").value = "";
  document.getElementById("signupPassword").value = "";
  toggleForm("login");
}

// ---------------------- LOGIN -------------------------
function login() {
  const email = document.getElementById("loginEmail").value;
  const password = document.getElementById("loginPassword").value;
  const msg = document.getElementById("message");

  if (!email || !password) {
    msg.textContent = "Enter email and password!";
    msg.style.color = "red";
    return;
  }

  let users = JSON.parse(localStorage.getItem("users")) || [];

  const user = users.find(u => u.email === email && u.password === password);

  if (user) {
    msg.textContent = `Welcome, ${user.name}!`;
    msg.style.color = "green";
    alert(`✅ Login successful!\nWelcome ${user.name}`);
  } else {
    msg.textContent = "Invalid email or password!";
    msg.style.color = "red";
  }
}
