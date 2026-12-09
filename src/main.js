

// gerer les evenements et coordonneer application


import { afficherPlantes } from "./ui.js";
import {
    chargerPlantes,
    ajouterPlante,
    supprimerPlantes,
    modifierPlantes
} from "./api.js";
import { validerFormulaire } from "./validation.js";






const form = document.querySelector("#formPlante");
const container = document.querySelector("#plants-container");

export const plantes = await chargerPlantes();

// Afficher les plantes
afficherPlantes(plantes);


// Ajouter ou modifier une plante


// Ajouter une plante
form.addEventListener("submit", async (e) => {

    e.preventDefault();

    // Valider le formulaire
    const obj = validerFormulaire();

    if (obj === null) {
        return;
    }

    try {

        // Ajouter la plante dans l'API
        await ajouterPlante(obj);

        alert("Plante ajoutée avec succès !");

        // Récupérer les nouvelles plantes
        const nouvellesPlantes = await chargerPlantes();

        // Actualiser le tableau
        plantes.splice(0, plantes.length, ...nouvellesPlantes);

        // Actualiser les cartes
        afficherPlantes(plantes);

        // Vider le formulaire
        form.reset();

    } catch (error) {

        console.log(error);
        alert("Erreur lors de l'ajout de la plante");

    }

});

// Recherche des plantes
const searchInput = document.querySelector("#recherche");

searchInput.addEventListener("input", (e) => {

    const valeur = e.target.value.toLowerCase().trim();

    const result = plantes.filter(plante =>
        plante.name.toLowerCase().includes(valeur)
    );

    afficherPlantes(result);

});


// Suppression d'une plante
container.addEventListener("click", async (e) => {

    if (e.target.classList.contains("btn-delete")) {

        const id = e.target.dataset.id;

        const confirmation = confirm(
            "Voulez-vous vraiment supprimer cette plante ?"
        );

        if (confirmation) {

            try {

                await supprimerPlantes(id);

                const nouvellesPlantes = await chargerPlantes();

                plantes.splice(0, plantes.length, ...nouvellesPlantes);

                afficherPlantes(plantes);

            } catch (error) {
                console.log(error);
            }
        }
    }
});


// Modification d'une plante


// Variables du formulaire de modification
const formModification = document.querySelector("#formModification");
const sectionModifier = document.querySelector("#modifier");

let idModifier = null;


// Détecter le clic sur Modifier
container.addEventListener("click", (e) => {

    if (e.target.classList.contains("btn-edit")) {

        // Récupérer l'id de la plante
        idModifier = e.target.dataset.id;

        // Chercher la plante
        const plante = plantes.find(p => p.id == idModifier);

        if (!plante) return;

        // Afficher le formulaire
        sectionModifier.classList.remove("hidden");

        // Remplir les champs
        document.querySelector("#editNom").value = plante.name;
        document.querySelector("#editNomScientifique").value = plante.scientificName;
        document.querySelector("#editType").value = plante.category;
        document.querySelector("#editQuantite").value = plante.quantity;
        document.querySelector("#editPrix").value = plante.price;
        document.querySelector("#editExposition").value = plante.Exposure;
        document.querySelector("#editArrosage").value = plante.Watering;
        document.querySelector("#editSeuil").value = plante.stock;
        document.querySelector("#editImage").value = plante.image;

        // Aller automatiquement vers le formulaire
        sectionModifier.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });
    }

});


// Enregistrer les modifications
formModification.addEventListener("submit", async (e) => {

    e.preventDefault();

    const planteModifiee = {
         
        name: document.querySelector("#editNom").value,
        scientificName: document.querySelector("#editNomScientifique").value,
        category: document.querySelector("#editType").value,
        quantity: Number(document.querySelector("#editQuantite").value),
        price: Number(document.querySelector("#editPrix").value),
        exposition: document.querySelector("#editExposition").value,
        watering: document.querySelector("#editArrosage").value,
        seuil: Number(document.querySelector("#editSeuil").value),
        image: document.querySelector("#editImage").value.trim()

    };

    try {

        // Modifier la plante dans l'API
        await modifierPlantes(idModifier, planteModifiee);

        // Récupérer les nouvelles données
        const nouvellesPlantes = await chargerPlantes();

        // Actualiser le tableau
        plantes.splice(0, plantes.length, ...nouvellesPlantes);

        // Actualiser les cartes
        afficherPlantes(plantes);

        alert("Modification réussie !");

        // Vider le formulaire
        formModification.reset();

        // Cacher le formulaire
        sectionModifier.classList.add("hidden");

        // Réinitialiser l'id
        idModifier = null;

    } catch (error) {

        console.log(error);
        alert("Erreur lors de la modification");

    }

});


// Bouton Annuler
document.querySelector("#btnAnnuler").addEventListener("click", () => {

    formModification.reset();

    sectionModifier.classList.add("hidden");

    idModifier = null;

});

// dashboard KPI calcul de quantités total du plantes avec reduce()


const qTotal = plantes.reduce((acc, plante) =>
    acc + plante.quantity, 0
);
console.log(qTotal)

const quantite = document.querySelector("#totalStock")

quantite.textContent = qTotal



// dashboard KPI calcul de le nombre total de références avec length



const totalReferences = plantes.length

const references = document.querySelector("#totalReferences");

references.textContent = totalReferences;


// // dashboard KPI calcul du plantes en stock faible avec filter

// const stockFaible = plantes.filter(p => p.quantity < 5);

// const nombreStockFaible = stockFaible.length;

// const stockFaibleElement = document.querySelector("#stockFaible");

// stockFaibleElement.textContent = nombreStockFaible;


// dashboard KPI calcul du valeur financiére avec reduce

const totalFinanciere = plantes.reduce((acc, plante) =>
    acc + (plante.quantity * plante.price),
    0
);

console.log(totalFinanciere);

const result = document.querySelector("#totalValeur");
result.textContent = totalFinanciere + " DH";

// tri par Nom : A → Z

const triAsc = document.querySelector("#tri")
triAsc.addEventListener("change", (e) => {

    const valeur = e.target.value;

    if (valeur === "nom-asc") {


        const re = plantes.sort((a, b) => a.name.localeCompare(b.name, 'fr'))
        console.log(re)
        afficherPlantes(re);



    }

});



// tri par Nom : Z → A

const triDesc = document.querySelector("#tri")
triDesc.addEventListener("change", (e) => {

    const valeur = e.target.value;

    if (valeur === "nom-desc") {


        const re2 = plantes.sort((a, b) => b.name.localeCompare(a.name, 'fr'))
        console.log(re2)
        afficherPlantes(re2);
    }
});

//tri par Prix : croissant 

const triPrix = document.querySelector("#tri")

triPrix.addEventListener("change", (e) => {

    const valeur = e.target.value;

    if (valeur === "prix-asc") {


        const triPrix = plantes.sort((a, b) => a.price - b.price)
        console.log(triPrix)
        afficherPlantes(triPrix);
    }
});

//tri par Prix : décroissant 

const triPrix2 = document.querySelector("#tri")

triPrix2.addEventListener("change", (e) => {

    const valeur = e.target.value;

    if (valeur === "prix-desc") {


        const triPrix2 = plantes.sort((a, b) => b.price - a.price)
        console.log(triPrix2)
        afficherPlantes(triPrix2);
    }
});

///tri par Stock croissant
const triStock = document.querySelector("#tri")

triStock.addEventListener("change", (e) => {

    const valeur = e.target.value;

    if (valeur === "quantite-asc") {


        const triStock = plantes.sort((a, b) => a.quantity - b.quantity)
        console.log(triStock)
        afficherPlantes(triStock);
    }
});

///tri par Stock décroissant
const triStock2 = document.querySelector("#tri")

triStock2.addEventListener("change", (e) => {

    const valeur = e.target.value;

    if (valeur === "quantite-desc") {


        const triStock2 = plantes.sort((a, b) => b.quantity - a.quantity)
        console.log(triStock2)
        afficherPlantes(triStock2);
    }
});
// filtrer par catégorie
const categorie = document.querySelector("#categorie");

categorie.addEventListener("change", (e) => {

    const valeur = e.target.value;

    if (valeur === "") {

        afficherPlantes(plantes);
    } else {

        const CResult = plantes.filter(
            plante => plante.category === categorie.value);
        console.log(CResult)
        afficherPlantes(CResult)
    }
    });
    

