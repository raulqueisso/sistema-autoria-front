import { Node } from "../entities/node.type";
import { API_URL } from "../includes/api";

export const NodeService = {
    async findAll(): Promise <Node[]> {
        let url = `${API_URL}/nodes`;
        const response = await fetch (url);
        if(!response.ok) {
            throw new Error(response.status.toString());
        }
        const data = await response.json();
        return data;
    }, 
    async findById(id:number): Promise <Node> {
        const response = await fetch (`${API_URL}/nodes/${id}`)
        const data = await response.json()
        return data
    }
}



