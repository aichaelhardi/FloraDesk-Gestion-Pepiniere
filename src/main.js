
import { afficherPlantes } from "./ui.js";
import { chargerPlantes } from "./api.js";
import { validerFormulaire} from "./validation.js"



const form = document.querySelector("#formPlante");
export const plantes = await chargerPlantes();

//  try {
//         // Récupérer les données
//     export const plantes = await chargerPlantes();
//     } catch (error) {

//         console.log(error);

//         container.innerHTML = `
//             <p class="text-red-500">
//                 Impossible de charger les plantes.
//             </p>
//         `;
//     }
afficherPlantes();

 form.addEventListener("submit" , async(e) =>{
    e.preventDefault()
    const obj=validerFormulaire()
    if(obj===null){
        return
    }
    else if (obj){
        plantes.push(obj)
        afficherPlantes()
        console.log(plantes)
    }
    alert(" plante is created with succés");
    form.reset()
 });

