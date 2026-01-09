import { servidor } from "./config";

//obtener lista de personas repetidas
export const verifyEmailPhone = async (persona_selected) => {
    const url = `${servidor}/api/contactDetector/searchPerson`;
   
    const options = {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            accept: 'application/json'
        },
        body: JSON.stringify({ persona_selected })
    };

    try {
        const response = await fetch(url, options);

        if (!response.ok) {
            throw new Error(`Error en la solicitud: ${response.status} ${response.statusText}`);
        }
        const data = await response.json();  
        const unicos = [...new Map(data.map(item => [item.id, item])).values()];
        return unicos  
    } catch (error) {
        console.error('Error en fetch:', error);
    }
}