const url = "http://localhost:3000/plants";



// sert a comminuquer avec server



// Récupérer les plantes (GET)
export async function chargerPlantes() {

    try {
        const response = await fetch(url);

        if (!response.ok) {
            throw new Error("Erreur de chargement");
        }

        const data = await response.json();

        return data;

    } catch (error) {
        console.log(error);
        throw error;
    }
}


// Ajouter une plante (POST)
export async function ajouterPlante(plante) {

    try {
        const response = await fetch(url, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(plante)
        });

        if (!response.ok) {
            throw new Error("Erreur lors de l'ajout");
        }

        return await response.json();

    } catch (error) {
        console.log(error);
        throw error;
    }
}


// Supprimer une plante (DELETE)
export async function supprimerPlantes(id) {

    try {
        const response = await fetch(`${url}/${id}`, {
            method: "DELETE"
        });

        if (!response.ok) {
            throw new Error("Erreur lors de la suppression");
        }

        return true;

    } catch (error) {
        console.log(error);
        throw error;
    }
}
//modifier une plante (PUT)
export async function modifierPlantes(id,plante) {

        const response = await fetch(`${url}/${id}`, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json"
            },
            body:JSON.stringify(plante)
        });
        

        if (!response.ok) {
            throw new Error("Erreur lors de la modification");
        }

        return await response.json();
    };
   