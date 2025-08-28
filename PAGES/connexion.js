const API_URL = "http://localhost:3000/users";
    const loginBtn = document.getElementById("loginBtn");

    loginBtn.addEventListener("click", async () => {
      const email = document.getElementById("email").value.trim();
      const password = document.getElementById("password").value.trim();
      const errorMsg = document.getElementById("errorMsg");

      if (!email || !password) {
        errorMsg.textContent = "Veuillez remplir tous les champs";
        return;
      }

      try {
        const res = await fetch(`${API_URL}?email=${email}&password=${password}`);
        const users = await res.json();

        if (users.length === 0) {
          errorMsg.textContent = "Email ou mot de passe incorrect";
          return;
        }

        const user = users[0];
        localStorage.setItem("user", JSON.stringify(user));

        if (user.role === "admin") {
          window.location.href = "admin.html";
        } else {
          window.location.href = "client.html";
        }
      } catch (err) {
        errorMsg.textContent = "⚠️ Erreur serveur";
        console.error(err);
      }
    });