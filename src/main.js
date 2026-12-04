import { afficherPlantes } from "./ui.js";
import { chargerPlantes, ajouterPlante,supprimerPlantes} from "./api.js";
import { validerFormulaire } from "./validation.js";

const form = document.querySelector("#formPlante");
const container = document.querySelector("#plants-container");

export const plantes = await chargerPlantes();

// Afficher les plantes
afficherPlantes(plantes);


// Ajouter une plante
form.addEventListener("submit", async (e) => {

    e.preventDefault();

    const obj = validerFormulaire();

    if (obj === null) {
        return;
    }
    else {
        try {

            await ajouterPlante(obj);

            const nouvellesPlantes = await chargerPlantes();

            plantes.splice(0, plantes.length, ...nouvellesPlantes);

            afficherPlantes(plantes);

            alert("Plante ajoutée avec succès");

            form.reset();

        } catch (error) {
            console.log(error);
        }
    }

});


// Search plantes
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