'use client'
import { House } from "#pods/house_list/api/"
import React from "react"
import Link from "next/link"
import styles from "./card_house.module.scss";
import Image from "next/image";
import { useCart } from "#context/cart_context";
interface Props {
    house: House
}
// "https://static.wikia.nocookie.net/rezero/images/b/b4/Rem_-_Anime.png/revision/latest?cb=20161116222258&path-prefix=es
export const CardHouse:React.FC<Props> = (props) => {
    const {house} = props
    const {addReserva, reservas, removeReserva} = useCart()
    const isReserved = reservas.some((r) => r.house.id === house.id);
    return (
        <div className={styles.card}>
            <div className={styles.card_info}>
                <Link prefetch={false} href={`houses/${house.id}`} className={styles.card_info_location}>
                    <Image 
                    src={`${process.env.NEXT_PUBLIC_BASE_PICTURES_URL}${house.image}`}
                    alt={house.name} 
                    width="350"
                    height="350"
                    />
                    <h4>{house.name}</h4>
                    <p>{house.city}</p>
                </Link>

                <div className={styles.card_info_footer}>
                    <p><span>{house.price } €</span> / noche</p>
                    <button
                        className={`${styles.card_info_footer_btn} ${isReserved ? styles.disabled : ""}`}
                        disabled={isReserved}
                        onClick={() => {
                            addReserva(house)
                           
                        }}
                        >Reservar</button>
                    <button
                        className={`${styles.card_info_footer_btn} ${styles.remove}`}
                        onClick={() => removeReserva(house)}
                        >Cancelar</button>
                </div>
            </div>
        </div>
    )
}