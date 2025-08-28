 const API_URL = "http://localhost:3000/orders";
    const searchBtn = document.getElementById("searchBtn");
    const resultsDiv = document.getElementById("results");

    // Fonction pour rechercher les commandes d’un client
    async function searchOrders() {
      const email = document.getElementById("emailInput").value.trim();

      if (!email) {
        alert("Veuillez entrer un email");
        return;
      }

      try {
        const response = await fetch(`${API_URL}?email=${encodeURIComponent(email)}`);
        const orders = await response.json();

        if (orders.length === 0) {
          resultsDiv.innerHTML = `<p class="text-center text-red-600 font-semibold">⚠️ Aucune commande trouvée pour cet email</p>`;
          return;
        }

        // Affichage des commandes
        let html = `
          <h3 class="text-xl font-bold mb-4">Vos commandes :</h3>
          <div class="overflow-x-auto bg-white shadow rounded-lg">
            <table class="min-w-full table-auto border">
              <thead class="bg-gray-100">
                <tr>
                  <th class="border px-4 py-2">ID</th>
                  <th class="border px-4 py-2">Type de projet</th>
                  <th class="border px-4 py-2">Description</th>
                  <th class="border px-4 py-2">Date</th>
                  <th class="border px-4 py-2">Statut</th>
                </tr>
              </thead>
              <tbody>
        `;

        orders.forEach(order => {
          html += `
            <tr>
              <td class="border px-4 py-2">${order.id}</td>
              <td class="border px-4 py-2">${order.projectType}</td>
              <td class="border px-4 py-2">${order.description}</td>
              <td class="border px-4 py-2">${new Date(order.date).toLocaleString()}</td>
              <td class="border px-4 py-2 font-semibold ${
                order.status === "Terminé" ? "text-green-600" :
                order.status === "En cours" ? "text-yellow-600" :
                "text-gray-600"
              }">${order.status || "En attente"}</td>
            </tr>
          `;
        });

        html += `</tbody></table></div>`;
        resultsDiv.innerHTML = html;

      } catch (error) {
        resultsDiv.innerHTML = `<p class="text-center text-red-600 font-semibold">⚠️ Erreur de connexion au serveur</p>`;
        console.error(error);
      }
    }




function logout(){ localStorage.removeItem("user"); window.location.href="login.html"; }

async function loadClientOrders(){
  const res=await fetch(`${API_URL}?clientId=${user.id}`);
  const orders=await res.json();
  const container=document.getElementById("ordersContainer");
  if(orders.length===0){ container.innerHTML="<p class='text-gray-500'>Vous n'avez aucune commande</p>"; return; }
  container.innerHTML="";
  orders.forEach(o=>{
    container.innerHTML+=`
<div class="bg-white p-4 shadow rounded-lg">
<h3 class="font-semibold">${o.projectType}</h3>
<p>${o.description}</p>
<p>Date: ${new Date(o.date).toLocaleDateString()}</p>
<p>Statut: <span class="${o.status==="Terminé"?"text-green-600":o.status==="En cours"?"text-yellow-600":"text-gray-600"} font-semibold">${o.status}</span></p>
<p>Paiement: ${o.paymentMethod || "Aucune"} ${o.paymentPhone? "("+o.paymentPhone+")":""}</p>
</div>`;
  });
}

loadClientOrders();





    // Bouton recherche
    searchBtn.addEventListener("click", searchOrders);