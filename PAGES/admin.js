 const ordersTable = document.getElementById("ordersTable");
    const refreshBtn = document.getElementById("refreshBtn");
    const API_URL = "http://localhost:3000/orders";

    // Fonction pour charger les commandes depuis l’API
    async function loadOrders() {
      try {
        const response = await fetch(API_URL);
        const orders = await response.json();

        if (orders.length === 0) {
          ordersTable.innerHTML = `<tr><td colspan="8" class="text-center p-4">Aucune commande pour le moment</td></tr>`;
          return;
        }

        ordersTable.innerHTML = ""; // reset table
        orders.forEach(order => {
          const row = document.createElement("tr");
          row.innerHTML = `
            <td class="border px-4 py-2">${order.id}</td>
            <td class="border px-4 py-2">${order.name}</td>
            <td class="border px-4 py-2">${order.email}</td>
            <td class="border px-4 py-2">${order.projectType}</td>
            <td class="border px-4 py-2">${order.amount || 0}</td>
            <td class="border px-4 py-2">${order.description}</td>
            <td class="border px-4 py-2">${new Date(order.date).toLocaleString()}</td>
            <td class="border px-4 py-2">
              <select class="statusSelect border rounded px-2 py-1" data-id="${order.id}">
                <option value="En attente" ${order.status === "En attente" ? "selected" : ""}>En attente</option>
                <option value="En cours" ${order.status === "En cours" ? "selected" : ""}>En cours</option>
                <option value="Terminé" ${order.status === "Terminé" ? "selected" : ""}>Terminé</option>
              </select>
            </td>
            <td class="border px-4 py-2 text-center">
              <button class="deleteBtn bg-red-600 text-white px-3 py-1 rounded hover:bg-red-700" data-id="${order.id}">🗑 Supprimer</button>
            </td>
          `;
          ordersTable.appendChild(row);
   
          async function deleteOrder(id) {
  if (!confirm("Voulez-vous vraiment supprimer cette commande ?")) return;
  await fetch(`${API_URL}/${id}`, { method: "DELETE" });
  loadOrders();
}


        });

        // Ajout des écouteurs pour les boutons et sélecteurs
        document.querySelectorAll(".deleteBtn").forEach(btn => {
          btn.addEventListener("click", () => deleteOrder(btn.dataset.id));
        });

        document.querySelectorAll(".statusSelect").forEach(select => {
          select.addEventListener("change", (e) => updateStatus(select.dataset.id, e.target.value));
        });

      } catch (error) {
        ordersTable.innerHTML = `<tr><td colspan="8" class="text-center p-4 text-red-600">⚠️ Erreur : Impossible de charger les commandes</td></tr>`;
        console.error(error);
      }
    }

    // Fonction pour supprimer une commande
    async function deleteOrder(id) {
      if (confirm("Voulez-vous vraiment supprimer cette commande ?")) {
        try {
          await fetch(`${API_URL}/${id}`, { method: "DELETE" });
          loadOrders();
        } catch (error) {
          alert("❌ Erreur lors de la suppression");
        }
      }
    }

    // Fonction pour mettre à jour le statut d’une commande
    async function updateStatus(id, newStatus) {
      try {
        await fetch(`${API_URL}/${id}`, {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ status: newStatus })
        });
        console.log(`✅ Statut mis à jour pour la commande ${id}`);
      } catch (error) {
        alert("⚠️ Erreur lors de la mise à jour du statut");
      }
    }

    // Charger les commandes au démarrage
    loadOrders();

    // Bouton actualiser
    refreshBtn.addEventListener("click", loadOrders);