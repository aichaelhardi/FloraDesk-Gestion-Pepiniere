
export async function afficherPlantes(result) {

    const container = document.querySelector("#plants-container");

        // Vider le conteneur
        container.innerHTML = "";

        // Vérifier si les plantes existent
        if (result.length === 0) {

            container.innerHTML = `
                <p>Aucune plante disponible.</p>
            `;
      
        } else {

            // Parcourir les plantes
            result.forEach(plante => {

                // Créer une carte
                const card = document.createElement("article");
                card.dataset.id = plante.id;
              

                card.className = "bg-white border border-green-100 rounded-2xl p-4";

                // Vérifier le stock
                let stock;

                if (plante.quantity <= 5) {
                    stock = "Stock faible";
                } else {
                    stock = "Disponible";
                }

                // Afficher les informations
                card.innerHTML = `
                    <img 
                        src="${plante.image}"
                        alt="${plante.name}"
                        class="w-full h-48 object-cover rounded-xl"
                    >

                    <h3 class="font-bold text-lg text-forest mt-3">
                        ${plante.id}
                    </h3>
                      <h3 class="font-bold text-lg text-forest mt-3">
                        ${plante.name}
                    </h3>

                    <p class="text-xs italic text-gray-400">
                        ${plante.scientificName}
                    </p>

                    <p class="text-sm text-gray-500 mt-3">
                        Catégorie : ${plante.category}
                    </p>

                    <p class="text-sm mt-2">
                        Quantité : ${plante.quantity} unités
                    </p>

                    <p class="text-sm mt-2">
                        Prix : ${plante.price} DH
                    </p>

                    <p class="text-sm mt-2">
                        Exposition : ${plante.exposition}
                    </p>

                    <p class="text-sm mt-2">
                        Arrosage : ${plante.watering}
                    </p>

                    <p class="text-sm font-semibold mt-3">
                        ${stock}
                    </p>

                    <div class="flex gap-2 mt-4">

                        <button 
                        class=" btn-edit flex-1 border border-green-100 text-forest py-2 rounded-lg"
                        data-id ="${plante.id}">
                            Modifier
                        </button>

                         <button 
                        class=" btn-delete flex-1 border border-green-100 text-forest py-2 rounded-lg"
                        data-id ="${plante.id}">
                            Supprimer
                        </button>


                    </div>
                `;

                // Ajouter la carte dans le conteneur
                container.appendChild(card);

            });

        }
}
