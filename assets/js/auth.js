function showRegister() {
  document.getElementById("loginForm").classList.add("hidden");
  document.getElementById("registerForm").classList.remove("hidden");
  document
    .querySelector(".register-btn")
    .classList.add("bg-blue-600", "text-white");
  document
    .querySelector(".register-btn")
    .classList.remove("text-gray-600", "hover:text-gray-800");
  document
    .querySelector(".login-btn")
    .classList.remove("bg-blue-600", "text-white");
  document
    .querySelector(".login-btn")
    .classList.add("text-gray-600", "hover:text-gray-800");
}
function showLogin() {
  document.getElementById("loginForm").classList.remove("hidden");
  document.getElementById("registerForm").classList.add("hidden");
  document
    .querySelector(".login-btn")
    .classList.add("bg-blue-600", "text-white");
  document
    .querySelector(".login-btn")
    .classList.remove("text-gray-600", "hover:text-gray-800");
  document
    .querySelector(".register-btn")
    .classList.remove("bg-blue-600", "text-white");
  document
    .querySelector(".register-btn")
    .classList.add("text-gray-600", "hover:text-gray-800");
}
// Form submission handlers
document.getElementById("loginForm").addEventListener("submit", async (e) => {
  e.preventDefault();
  const email = document.getElementById("loginEmail").value;
  const password = document.getElementById("loginPassword").value;
  try {
    let formData = new FormData();
    formData.append("email", email);
    formData.append("password", password);
    const res = await fetch("http://127.0.0.1:8000/api/login", {
      headers: {
        accept: "application/json",
      },
      body: formData,
      method: "POST",
    });
    const data = await res.json();
    console.log(data);
    if (data.success) {
      const max_age = 1 * 24 * 3600;
      document.cookie = `auth_token=${data.token}; max-age=${max_age}; path=/; SameSite=Lax`;
      localStorage.setItem("user", JSON.stringify(data.user));
      window.location.href = "dashboard.html";
    }
    console.log(data);
  } catch (error) {
    console.error("Erro:", error);
  }
});

document
  .getElementById("registerForm")
  .addEventListener("submit", async (e) => {
    e.preventDefault();
    const password = document.getElementById("registerPassword").value;
    const confirmPassword = document.getElementById("confirmPassword").value;
    const name = document.getElementById("fullName").value;
    const email = document.getElementById("registerEmail").value;
    if (password.length < 8) {
      alert("password could be 8 characters");
      return;
    }
    if (password !== confirmPassword) {
      alert("Passwords do not match!");
      return;
    }
    try {
      let formData = new FormData();
      formData.append("name", name);
      formData.append("email", email);
      formData.append("password", password);
      formData.append("password_confirmation", confirmPassword);
      const res = await fetch("http://127.0.0.1:8000/api/register", {
        headers: {
          accept: "application/json",
        },
        body: formData,
        method: "POST",
      });
      const data = await res.json();
      console.log(data);
      if (data.success) {
        const max_age = 1 * 24 * 3600;
        document.cookie = `auth_token=${data.token}; max-age=${max_age}; path=/; SameSite=Lax`;
        localStorage.setItem("user", JSON.stringify(data.user));
        window.location.href = "dashboard.html";
      }
    } catch (error) {
      console.error(error);
    }
  });

function togglePassword(inputId) {
  const input = document.getElementById(inputId);
  const isPassword = input.type === "password";
  input.type = isPassword ? "text" : "password";
}

