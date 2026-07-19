const token = localStorage.getItem("token");

if (!token) {
  window.location.href = "/login.html";
}

async function loadProfile() {
  try {
    const response = await fetch("http://localhost:5000/api/profile", {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    const data = await response.json();

    document.getElementById("username").innerText = data.username;

    document.getElementById("email").innerText = data.email;

    document.getElementById("joinedDate").innerText = new Date(
      data.created_at,
    ).toLocaleDateString();

    document.getElementById("avatar").innerText = data.username
      .charAt(0)
      .toUpperCase();
  } catch (error) {
    console.log(error);
  }
}

async function loadStats() {
  try {
    const response = await fetch("http://localhost:5000/api/dashboard", {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    const data = await response.json();

    document.getElementById("totalTests").innerText =
      data.stats.totalTests || 0;

    document.getElementById("bestWpm").innerText = data.stats.bestWpm || 0;

    document.getElementById("bestAccuracy").innerText =
      (data.stats.bestAccuracy || 0) + "%";
  } catch (error) {
    console.log(error);
  }
}

loadProfile();
loadStats();

document.getElementById("logoutBtn").addEventListener("click", () => {
  localStorage.clear();
  window.location.href = "/login.html";
});

const profileNavToggle = document.getElementById("nav-toggle");
const profileNavLinks = document.getElementById("nav-links");
if (profileNavToggle && profileNavLinks) {
  profileNavToggle.addEventListener("click", () => {
    profileNavLinks.classList.toggle("hidden");
    const expanded = !profileNavLinks.classList.contains("hidden");
    profileNavToggle.setAttribute("aria-expanded", expanded);
  });
}
