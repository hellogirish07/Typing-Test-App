const loginForm = document.getElementById("loginForm");

loginForm.addEventListener("submit", async (e) => {
  e.preventDefault();
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;
  try {
    const response = await fetch("http://localhost:5000/api/login", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },

      body: JSON.stringify({
        email,
        password,
      }),
    });

    const data = await response.json();
    alert(data.message);

    if (response.ok) {
      localStorage.setItem("token", data.token);
      localStorage.setItem("username", data.username || email);

      const payload = JSON.parse(atob(data.token.split(".")[1]));
      localStorage.setItem("user_id", payload.id);
      
      window.location.href = "/test.html";
    }
  } catch (error) {
    console.log(error);
  }
});
