'use client'
import { CardHouse } from "#components/card_house";
import { useCart } from "#context/cart_context";

import React from "react";
import './booking.scss'

export const Booking = () => {
    const {reservas, removeReserva} = useCart()
    return (
        <section className='section_reservas'>
            <div className="section_reservas_header">
                <h2>Mis Reservas</h2>
                {reservas.length === 0 ? <p>No hay ninguna reserva</p> : ""}
            </div>
            <div className="section_reservas_main">
                {reservas.map((r) => {
                    return (
                        <article key={r.house.name}>
                            <CardHouse house={r.house}/>
                        </article>
                    )
                })}

            </div>
        </section>
    )
}

export default Booking