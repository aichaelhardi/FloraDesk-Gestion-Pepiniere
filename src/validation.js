// //validation du formulaire avec regex


const inputNom = document.getElementById("nom");
const inputScience = document.getElementById("nomScientifique");
const inputCategory = document.getElementById("type");
const inputQUantity = document.getElementById("quantite");
const inputPrice = document.getElementById("prix");
const inputExposure = document.getElementById("exposition");
const inputWatering = document.getElementById("arrosage");
const inputStock = document.getElementById("seuil");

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
        console.log("Nom invalide");
        valide = false;
    }

    // Nom scientifique (facultatif)
    if (
        inputScience.value.trim() !== "" &&
        !regexScience.test(inputScience.value.trim())
    ) {
        console.log("Nom scientifique invalide");
        valide = false;
    }

    // Catégorie
    if (inputCategory.value === "") {
        console.log("Veuillez choisir une catégorie");
        valide = false;
    }

    // Prix
    if (
        !regexPrice.test(inputPrice.value) ||
        Number(inputPrice.value) < 0
    ) {
        console.log("Prix invalide");
        valide = false;
    }

    // Quantité
    if (
        !regexQuantity.test(inputQUantity.value) ||
        Number(inputQUantity.value) < 0
    ) {
        console.log("Quantité invalide");
        valide = false;
    }

    // Seuil de stock
    if (
        !regexStock.test(inputStock.value) ||
        Number(inputStock.value) < 0
    ) {
        console.log("Seuil invalide");
        valide = false;
    }

    // Exposition et arrosage
    if (inputExposure.value === "" || inputWatering.value === "") {
        console.log("Veuillez remplir tous les champs");
        valide = false;
    }

   
if(valide){
        return {
id: "plt-"+Date.now().toString(),
name: inputNom.value.trim(),
scientificName: inputScience.value.trim(),
category: inputCategory.value .trim() ,
exposition: inputExposure.value  ,
watering: inputWatering.value  ,
quantity: inputQUantity.value ,
price: inputPrice.value ,
image: "https://images.unsplash.com/photo-1618164436241-4473940d1f5c?auto=format&fit=crop&w=600&q=80",
        }
    } return null
}