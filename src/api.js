
export async function chargerPlantes() {

    const url = '../plants.json';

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
