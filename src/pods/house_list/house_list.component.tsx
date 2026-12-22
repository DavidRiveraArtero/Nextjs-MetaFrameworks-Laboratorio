'use client'
import React, { useState } from "react";
import { House } from "./api";
import { CardHouse } from "#components/card_house";
import "./house_list.component.scss"
import { Search } from "#components/search.component";

interface Props {
    houses:House[]
}

const ListHouse:React.FC<Props> = (props) => {
    const {houses} = props
    const [houseFilter, setHouseFilter] = useState<House[]>([...houses])


    return (
        <>
            <Search houses={houses} setHouseFilter={setHouseFilter} />
            <section className="main_section_houses">
                <h3>Casas populares</h3>
                <div className="main_section_houses_list">
                    {houseFilter.map((house) => {
                        return (
                            <article key={house.id}>
                                <CardHouse house={house} key={house.id}/>
                            </article>
                        )
                    })}
                </div>
            </section>
          
            
            
        </>
    )
}

export default ListHouse
