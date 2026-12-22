import { House as houseAM } from "./api_model";

export const getHouses = (options?: RequestInit):Promise<houseAM[]> => 
    fetch('http://localhost:3001/api/houses', options).then((data) => data.json() )