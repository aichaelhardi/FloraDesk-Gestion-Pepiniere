
import { ajouterPlante } from "./api.js";
import { plantes } from "./main.js";
import { afficherPlantes } from "./ui.js";

// Récupération des plantes details
const inputNom = document.getElementById("nom");
const inputScience = document.getElementById("nomScientifique");
const inputCategory = document.getElementById("type");
const inputQUantity = document.getElementById("quantite");
const inputPrice = document.getElementById("prix");
const inputExposure = document.getElementById("exposition");
const inputWatering = document.getElementById("arrosage");
const inputStock = document.getElementById("seuil");

// Récupération des éléments d'erreur
const erreurNom = document.querySelector('[data-error-for="nom"]');
const erreurScience = document.querySelector('[data-error-for="nomScientifique"]');
const erreurCategory = document.querySelector('[data-error-for="type"]');
const erreurQUantity = document.querySelector('[data-error-for="quantite"]');
const erreurPrice = document.querySelector('[data-error-for="prix"]');
const erreurExposure = document.querySelector('[data-error-for="exposition"]');
const erreurWatering = document.querySelector('[data-error-for="arrosage"]');
const erreurStock = document.querySelector('[data-error-for="seuil"]');

// Les Regex
const regexNom = /^[A-Za-zÀ-ÿ\s'-]{2,50}$/;
const regexScience = /^[A-Za-zÀ-ÿ\s.-]{2,100}$/;
const regexPrice = /^\d+(\.\d{1,2})?$/;
const regexStock = /^\d+$/;
const regexQuantity = /^\d+$/;

// Validation
export function validerFormulaire() {

    let valide = true;

    // Nom
    if (!regexNom.test(inputNom.value.trim())) {
        erreurNom.textContent = "Le nom doit contenir entre 2 et 50 caractères.";
        erreurNom.classList.remove("hidden");
        valide = false;
    } else {
        erreurNom.textContent = "";
        erreurNom.classList.add("hidden");
    }

    // Nom scientifique (facultatif)
    if (inputScience.value.trim() !== "" && !regexScience.test(inputScience.value.trim())){
        erreurScience.textContent = "Le nom scientifique est invalide.";
        erreurScience.classList.remove("hidden");
        valide = false;
    } else {
        erreurScience.textContent = "";
        erreurScience.classList.add("hidden");
    }

    // Catégorie
    if (inputCategory.value === "") {
        erreurCategory.textContent = "Veuillez choisir une catégorie.";
        erreurCategory.classList.remove("hidden");
        valide = false;
    } else {
        erreurCategory.textContent = "";
        erreurCategory.classList.add("hidden");
    }

    // Prix
    if (
        inputPrice.value.trim() === "" ||
        !regexPrice.test(inputPrice.value.trim())
    ) {
        erreurPrice.textContent = "Veuillez saisir un prix positif valide.";
        erreurPrice.classList.remove("hidden");
        valide = false;
    } else {
        erreurPrice.textContent = "";
        erreurPrice.classList.add("hidden");
    }

    // Quantité
    if (
        inputQUantity.value.trim() === "" ||
        !regexQuantity.test(inputQUantity.value.trim())
    ) {
        erreurQUantity.textContent = "La quantité doit être un nombre entier positif.";
        erreurQUantity.classList.remove("hidden");
        valide = false;
    } else {
        erreurQUantity.textContent = "";
        erreurQUantity.classList.add("hidden");
    }

    // Seuil de stock
    if (
        inputStock.value.trim() === "" ||
        !regexStock.test(inputStock.value.trim())
    ) {
        erreurStock.textContent = "Le seuil doit être un nombre entier positif.";
        erreurStock.classList.remove("hidden");
        valide = false;
    } else {
        erreurStock.textContent = "";
        erreurStock.classList.add("hidden");
    }

    // Exposition
    if (inputExposure.value === "") {
        erreurExposure.textContent = "Veuillez choisir une exposition.";
        erreurExposure.classList.remove("hidden");
        valide = false;
    } else {
        erreurExposure.textContent = "";
        erreurExposure.classList.add("hidden");
    }

    // Arrosage
    if (inputWatering.value === "") {
        erreurWatering.textContent = "Veuillez choisir un arrosage.";
        erreurWatering.classList.remove("hidden");
        valide = false;
    } else {
        erreurWatering.textContent = "";
        erreurWatering.classList.add("hidden");
    }

    // Si le formulaire est valide, retourner l'objet
    if (valide) {
        return {
            id: "plt-" + (plantes.length + 1),
            name: inputNom.value.trim(),
            scientificName: inputScience.value.trim(),
            category: inputCategory.value,
            exposition: inputExposure.value,
            watering: inputWatering.value,
            quantity: Number(inputQUantity.value),
            price: Number(inputPrice.value),
            image: "https://images.unsplash.com/photo-1618164436241-4473940d1f5c?auto=format&fit=crop&w=600&q=80"
        };
    }

    return null;
}
// // Recherche d'une plante

// const searchInput = document.querySelector("#recherche");
// const valeur = searchInput.value.trim().toLowerCase();
// const result = plantes.filter(plante => 
//    plante.nom.toLowerCase().includes(valeur)
// );
//  afficherPlantes(result);