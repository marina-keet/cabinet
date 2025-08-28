function logout() {
    localStorage.removeItem("user");
    window.location.href = "login.html";
  }

const form = document.getElementById("orderForm");
  const confirmation = document.getElementById("confirmation");

  form.addEventListener("submit", async function(e) {
    e.preventDefault();

    const orderData = {
      name: document.getElementById("name").value,
      email: document.getElementById("email").value,
      projectType: document.getElementById("projectType").value,
      description: document.getElementById("description").value,
      date: new Date().toISOString()
    };

    try {
      const response = await fetch("http://localhost:3000/orders", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(orderData)
      });

      if (response.ok) {
        confirmation.classList.remove("hidden");
        form.reset();
      } else {
        alert("❌ Erreur lors de l’envoi de la commande");
      }
    } catch (error) {
      alert("⚠️ Impossible de contacter le serveur");
      console.error(error);
    }
  });

  function togglePaymentFields() {
  const method = document.getElementById("paymentMethod").value;
  const phoneField = document.getElementById("phoneField");
  if (method) {
    phoneField.classList.remove("hidden");
  } else {
    phoneField.classList.add("hidden");
  }
}

document.getElementById("orderForm").addEventListener("submit", function(e) {
  e.preventDefault();
  document.getElementById("confirmation").classList.remove("hidden");
});

function togglePaymentFields() {
  const method = document.getElementById("paymentMethod").value;
  const phoneField = document.getElementById("phoneField");
  if (method) {
    phoneField.classList.remove("hidden");
  } else {
    phoneField.classList.add("hidden");
  }
}

// Fonction pour simuler le paiement Mobile Money
async function simulateMobileMoneyPayment(method, phone, amount = 10) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      console.log(`Paiement ${method} de ${amount}$ pour le numéro ${phone} effectué !`);
      resolve({ success: true, transactionId: Date.now() });
    }, 2000); // délai simulé
  });
}

// Soumission du formulaire
document.getElementById("orderForm").addEventListener("submit", async function(e) {
  e.preventDefault();

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const projectType = document.getElementById("projectType").value;
  const description = document.getElementById("description").value.trim();
  const paymentMethod = document.getElementById("paymentMethod").value;
  const phone = document.getElementById("phone").value.trim();

  // Vérification du paiement
  if (paymentMethod && !phone) {
    alert("Veuillez saisir votre numéro Mobile Money !");
    return;
  }

  // Simuler paiement si méthode choisie
  let paymentInfo = null;
  if (paymentMethod) {
    paymentInfo = await simulateMobileMoneyPayment(paymentMethod, phone);
    if (!paymentInfo.success) {
      alert("Le paiement a échoué !");
      return;
    }
  }

  // Enregistrer la commande 
  const order = {
    name, email, projectType, description,
    paymentMethod: paymentMethod || "Aucune",
    paymentPhone: phone || null,
    paymentTransactionId: paymentInfo ? paymentInfo.transactionId : null,
    date: new Date(),
    status: "En attente"
  };

  // Envoi vers json-server
  try {
    await fetch("http://localhost:3000/orders", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(order)
    });
    document.getElementById("confirmation").classList.remove("hidden");
    document.getElementById("orderForm").reset();
    document.getElementById("phoneField").classList.add("hidden");
  } catch (err) {
    alert("Erreur lors de l'enregistrement de la commande");
    console.error(err);
  }
});



function togglePaymentFields() {
  const method = document.getElementById("paymentMethod").value;
  const phoneField = document.getElementById("phoneField");
  if (method) {
    phoneField.classList.remove("hidden");
  } else {
    phoneField.classList.add("hidden");
  }
}

// Calcul du montant selon le type de projet
const projectTypeSelect = document.getElementById("projectType");
const amountInput = document.getElementById("amount");

const projectPrices = {
  "Application Web": 900,
  "Application Mobile": 800,
  "Logiciel": 1000,
  "Autre": 300
};

projectTypeSelect.addEventListener("change", () => {
  const selected = projectTypeSelect.value;
  amountInput.value = projectPrices[selected] || 0;
});
projectTypeSelect.addEventListener("change", () => {
  const selected = projectTypeSelect.value;
  amountInput.value = projectPrices[selected] || 0;
});

// Formulaire avec paiement simulé
document.getElementById("orderForm").addEventListener("submit", async function(e){
  e.preventDefault();

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const projectType = document.getElementById("projectType").value;
  const description = document.getElementById("description").value.trim();
  const paymentMethod = document.getElementById("paymentMethod").value;
  const phone = document.getElementById("phone").value.trim();
  const amount = amountInput.value;

  if (paymentMethod && !phone) {
    alert("Veuillez saisir votre numéro Mobile Money !");
    return;
  }

  // Simulation paiement Mobile Money
  let paymentInfo = null;
  if (paymentMethod) {
    paymentInfo = await new Promise((resolve) => {
      setTimeout(() => {
        console.log(`Paiement ${paymentMethod} de ${amount}$ pour le numéro ${phone} effectué !`);
        resolve({ success: true, transactionId: Date.now() });
      }, 2000);
    });
    if (!paymentInfo.success) {
      alert("Le paiement a échoué !");
      return;
    }
  }

  // Ici on peut envoyer la commande au serveur ou json-server
  const order = {
    name, email, projectType, description, amount,
    paymentMethod: paymentMethod || "Aucune",
    paymentPhone: phone || null,
    paymentTransactionId: paymentInfo ? paymentInfo.transactionId : null,
    date: new Date(),
    status: "En attente"
  };

  console.log("Commande envoyée :", order);
  document.getElementById("confirmation").classList.remove("hidden");
  document.getElementById("orderForm").reset();
  document.getElementById("phoneField").classList.add("hidden");
  amountInput.value = "";
});

