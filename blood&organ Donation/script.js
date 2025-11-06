// ==========================
// Toggle Login/Register Forms
// ==========================
const container = document.querySelector('.container');
const registerBtn  = document.querySelector('.register-btn');
const loginBtn  = document.querySelector('.login-btn');

const loginFormBox = document.querySelector('.form-box.login');
const registerFormBox = document.querySelector('.form-box.register');

registerBtn.addEventListener('click', () => {
  loginFormBox.classList.remove('active');
  registerFormBox.classList.add('active');
});

loginBtn.addEventListener('click', () => {
  registerFormBox.classList.remove('active');
  loginFormBox.classList.add('active');
});

// ==========================
// Detect Current Page Role
// ==========================
const currentPageRole = document.getElementById("pageRole")?.value || "Donor";

// Helper to get correct storage key
function getStorageKey() {
  return currentPageRole === "Finder" ? "finders" : "donors";
}

// ==========================
// Registration
// ==========================
const registerForm = document.getElementById("registerForm");
if (registerForm) {
  registerForm.addEventListener("submit", function (e) {
    e.preventDefault();

    const username = document.getElementById("regUsername").value.trim();
    const email = document.getElementById("regEmail").value.trim();
    const password = document.getElementById("regPassword").value;
    const bloodGroup = document.getElementById("regBloodGroup")?.value || "";
    const phone = document.getElementById("regPhone")?.value || "";
    const location = document.getElementById("regLocation")?.value || "";
    const role = currentPageRole;

    // Load users of this role
    let users = JSON.parse(localStorage.getItem(getStorageKey())) || [];

    // Check duplicate
    if (users.some(u => u.username === username)) {
      alert("Username already exists!");
      return;
    }

    const user = { username, email, password, bloodGroup, phone, location, role };
    users.push(user);

    localStorage.setItem(getStorageKey(), JSON.stringify(users));

    alert(`${role} Registration successful!`);
    registerForm.reset();
    registerFormBox.classList.remove('active');
    loginFormBox.classList.add('active');
  });
}

// ==========================
// Login
// ==========================
const loginForm = document.getElementById("loginForm");
if (loginForm) {
  loginForm.addEventListener("submit", function (e) {
    e.preventDefault();
    const username = document.getElementById("loginUsername").value.trim();
    const password = document.getElementById("loginPassword").value;

    let users = JSON.parse(localStorage.getItem(getStorageKey())) || [];
    const user = users.find(u => u.username === username);

    if (!user) {
      alert("No such user!");
      return;
    }

    if (user.password === password && user.role === currentPageRole) {
      alert("Login successful!");
      if (currentPageRole === "Donor") {
        window.location.href = "donor-dashboard.html";
      } else {
        window.location.href = "finder-dashboard.html";
      }
    } else if (user.password === password && user.role !== currentPageRole) {
      alert(`⚠️ You cannot log in as ${user.role} on ${currentPageRole} page.`);
    } else {
      alert("Invalid credentials!");
    }
  });
}

// ==========================
// Add/Remove Container Active
// ==========================
registerBtn.addEventListener('click', () => {
  container.classList.add('active');
});

loginBtn.addEventListener('click', () => {
  container.classList.remove('active');
});

// ==========================
// Admin Shortcut (hidden)
// ==========================
document.addEventListener("keydown", function (e) {
  if (e.ctrlKey && e.altKey && e.key.toLowerCase() === "a") {
    window.location.href = "admin-login.html";
  }
});
