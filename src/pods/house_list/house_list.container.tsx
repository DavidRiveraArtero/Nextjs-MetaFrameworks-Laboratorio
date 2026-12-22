import { getHouses, House } from "./api"
import ListHouse from "./house_list.component"

export const HouseListContainer = async() => {
    const houses:House[] = await getHouses({
        next: {
            revalidate: 10
        }
    })
    return <ListHouse houses={houses}/>
}
