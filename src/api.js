  const url = './plants.json';
export async function chargerPlantes() {

    try {
        const response = await fetch(url);

        if (!response.ok) {
            throw new Error(`Response status: ${response.status}`);
        }

        const data = await response.json();

        return data.plants;

    } catch (error) {
        console.log(error);
        throw error;
    }
}
 
// Récupérer les plantes
export async function fetchPlantes(url) {

    const response = await fetch();

    if (!response.ok) {
        throw new Error("Erreur de chargement");
    }

    return await response.json();
}

// Ajouter une plante
export async function ajouterPlante(plante) {
  const response = await fetch();

    if (!response.ok) {
        throw new Error("Erreur de chargement");
    }

    return await response.json();
}
 