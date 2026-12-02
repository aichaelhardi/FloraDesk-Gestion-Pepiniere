
import { chargerPlantes } from "./api.js";

export async function afficherPlantes() {

    const container = document.querySelector("#plants-container");

    try {

        // Récupérer les données
        const plantes = await chargerPlantes();

        // Vider le conteneur
        container.innerHTML = "";

        // Vérifier si les plantes existent
        if (plantes.length === 0) {

            container.innerHTML = `
                <p>Aucune plante disponible.</p>
            `;

        } else {

            // Parcourir les plantes
            plantes.forEach(plante => {

                // Créer une carte
                const card = document.createElement("article");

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

                        <button class="flex-1 border border-green-100 text-forest py-2 rounded-lg">
                            Modifier
                        </button>

                        <button class="flex-1 border border-red-100 text-red-500 py-2 rounded-lg">
                            Supprimer
                        </button>

                    </div>
                `;

                // Ajouter la carte dans le conteneur
                container.appendChild(card);

            });

        }

    } catch (error) {

        console.log(error);

        container.innerHTML = `
            <p class="text-red-500">
                Impossible de charger les plantes.
            </p>
        `;
    }
}
//validation du formulaire avec regex
   const form = document.querySelector("#formPlante")
   const  inputNom = document .getElementById("nom")
   const inputScience = document.getElementById("nomScientifique")
   const inputCategory = document.getElementById("type")
   const inputQUantity = document.getElementById("quantite")
   const inputPrice = document.getElementById("prix")
   const   inputExposure = document.getElementById("exposition")
   const   inputWatering = document.getElementById("arrosage")
   const   inputStock = document.getElementById("seuil")
   //validation des champs
 const regexNom = /^[A-Za-zÀ-ÿ\s'-]{2,50}$/
 const regexScience =/^[A-Za-zÀ-ÿ\s.-]{2,100}$/
 const regexPrice =/^\d+(\.\d{1,2})?$/
 const regexStock =/^\d+$/
 const regexQuantity =/^\d+$/

 
function validerFormulaire(){
if(!regexNom.test (inputNom.value.trim())){
  console.log("nom doit contenir entre 2 et 50 caractére");
}
if (inputScience.value.trim() !== "" && !regexScience.test(inputScience.value.trim())) {
    console.log("Le nom scientifique doit contenir entre 2 et 100 caractères");
}
if(!regexPrice.test (inputPrice.value)){
  console.log(" champ doit contenir un nombre positif avec deux décimales maximum");
}
if(!regexStock.test (inputStock.value)){
  console.log("champ doit contenir un nombre entier positif.");
}
if(!regexQuantity.test (inputQUantity.value)){
  console.log("champ doit contenir un nombre entier positif.");
}

if(inputCategory.value === ""){
  console.log("veuillez choisir une categorie ");
}
if(Number(inputPrice.value) < 0){
  console.log(" champ ne doit pas contenir un nombre négative");
}
if(Number(inputStock.value) < 0){
  console.log(" champ ne doit pas contenir un nombre négative");
}
if(Number(inputQUantity.value) < 0){
  console.log(" champ ne doit pas contenir un nombre négative");
}
}


     




