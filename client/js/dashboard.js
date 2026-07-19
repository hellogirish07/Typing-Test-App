const token = localStorage.getItem("token");

if (!token) {
  window.location.href = "/login.html";
}

async function loadDashboard() {
  try {
    const response = await fetch("http://localhost:5000/api/dashboard", {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    const data = await response.json();

    document.getElementById("totalTests").innerText = data.stats.totalTests;

    document.getElementById("bestWpm").innerText = data.stats.bestWpm || 0;

    document.getElementById("averageWpm").innerText =
      data.stats.averageWpm || 0;

    document.getElementById("bestAccuracy").innerText =
      (data.stats.bestAccuracy || 0) + "%";

    const tableBody = document.getElementById("recentTestsBody");

    tableBody.innerHTML = "";

    data.recentTests.forEach((test) => {
      tableBody.innerHTML += `
                <tr class="border-b border-zinc-800">

                    <td class="p-5">
                        ${test.test_type}
                    </td>

                    <td class="p-5">
                        ${test.test_time}s
                    </td>

                    <td class="p-5">
                        ${test.wpm}
                    </td>

                    <td class="p-5">
                        ${test.accuracy}%
                    </td>

                    <td class="p-5">
                        ${new Date(test.created_at).toLocaleDateString()}
                    </td>

                </tr>
            `;
    });

    document.getElementById("welcomeText").innerText =
      `Welcome Back, ${data.username} 👋`;
  } catch (error) {
    console.log(error);
  }
}

loadDashboard();

document.getElementById("logoutBtn").addEventListener("click", () => {
  localStorage.clear();

  window.location.href = "/login.html";
});

const dashboardNavToggle = document.getElementById("nav-toggle");
const dashboardNavLinks = document.getElementById("nav-links");
if (dashboardNavToggle && dashboardNavLinks) {
  dashboardNavToggle.addEventListener("click", () => {
    dashboardNavLinks.classList.toggle("hidden");
    const expanded = !dashboardNavLinks.classList.contains("hidden");
    dashboardNavToggle.setAttribute("aria-expanded", expanded);
  });
}
