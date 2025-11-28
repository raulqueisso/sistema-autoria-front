import { Link } from "../entities/link.type";
import { API_URL } from "../includes/api";

export const LinkService = {
    async findAll(): Promise <Link[]> {
        let url = `${API_URL}/links`;
        const response = await fetch (url);
        if(!response.ok) {
            throw new Error(response.status.toString());
        }
        const data = await response.json();
        return data;
    }, 
    async findById(id:number): Promise <Link> {
        const response = await fetch (`${API_URL}/links/${id}`)
        const data = await response.json()
        return data
    }
}



