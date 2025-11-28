import { Historia } from "../entities/historia.type";
import { API_URL } from "../includes/api";

export const HistoriaService = {
    async findAll(): Promise <Historia[]> {
        let url = `${API_URL}/historias`;
        const response = await fetch (url);
        if(!response.ok) {
            throw new Error(response.status.toString());
        }
        const data = await response.json();
        return data;
    }, 
    async findById(id:number): Promise <Historia> {
        const response = await fetch (`${API_URL}/historias/${id}`)
        const data = await response.json()
        return data
    }
}



