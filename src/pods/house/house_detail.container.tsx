import { getHouse } from "./api"
import HouseDetail from "./house_detail.component"

interface Props {
    houseId: string
}

export const HouseDetailContainer = async(props:Props) => {
    const house = await getHouse(props.houseId)
    return <HouseDetail house={house}/>
}

