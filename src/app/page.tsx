import { HouseListContainer } from "#pods/house_list/house_list.container";
import "./index.scss"
import { Metadata } from "next";


export const metadata: Metadata = {
    title: 'Booking a rural house - Home'
}

export const RootPage = () => {
    //const houses:House[] = await getHouses()



    return (
        <div className="main">
            <section className="main_section_header">
                <h2>Donde empieza tu descanso</h2>
                <h3>Busca y reserva en un solo click</h3>
            </section>
            <HouseListContainer/>
        </div>
    )
}

export default RootPage