import { House as HouseAM } from "#pods/house_list/api/";

export const getHouse = (id:string):Promise<HouseAM> => fetch(`http://localhost:3001/api/houses/${id}`).then((data) => data.json())