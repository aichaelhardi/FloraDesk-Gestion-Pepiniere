
// 1. Récupérer les coordonnées de la ville
async function chargerCoordonnees(ville) {
    const url = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(ville)}&countryCode=MA&count=1&language=fr`;

    const response = await fetch(url);
    const data = await response.json();

    if (data.results && data.results.length > 0) {
        return {
            latitude: data.results[0].latitude,
            longitude: data.results[0].longitude
        };
    } else {
        return null;
    }
}

// 2. Récupérer et afficher la météo
async function afficherMeteo(ville) {
    const loading = document.querySelector("#meteoLoading");
    const erreur = document.querySelector("#meteoErreur");

    loading.classList.remove("hidden");
    erreur.classList.add("hidden");

    try {
        const coordonnees = await chargerCoordonnees(ville);

        if (coordonnees === null) {
            erreur.textContent = "Ville introuvable";
            erreur.classList.remove("hidden");
            return;
        }

        const url = `https://api.open-meteo.com/v1/forecast?latitude=${coordonnees.latitude}&longitude=${coordonnees.longitude}&current=temperature_2m,wind_speed_10m,precipitation&timezone=auto`;

        const response = await fetch(url);
        const data = await response.json();

        if (response.ok && data.current) {
            document.querySelector("#meteoVille").textContent = ville;

            document.querySelector("#temperature").textContent =
                data.current.temperature_2m + " °C";

            document.querySelector("#vent").textContent =
                data.current.wind_speed_10m + " km/h";

            document.querySelector("#precipitations").textContent =
                data.current.precipitation + " mm";

            const conseil = document.querySelector("#conseil");

            if (data.current.precipitation > 0) {
                conseil.textContent =
                    "Il y a des précipitations. Vérifiez l'humidité du sol avant d'arroser.";
            } else {
                conseil.textContent =
                    "Pas de précipitations actuellement. Vérifiez l'humidité du sol avant d'arroser.";
            }

        } else {
            erreur.textContent = "Impossible de récupérer la météo.";
            erreur.classList.remove("hidden");
        }

    } catch (error) {
        erreur.textContent = "Une erreur est survenue lors du chargement.";
        erreur.classList.remove("hidden");
        console.log(error);

    } finally {
        loading.classList.add("hidden");
    }
}

// 3. Sélectionner une ville
const villeSelect = document.querySelector("#ville");

villeSelect.addEventListener("change", () => {
    const ville = villeSelect.value;
    afficherMeteo(ville);
});

// 4. Afficher la météo de la ville par défaut
afficherMeteo(villeSelect.value);
