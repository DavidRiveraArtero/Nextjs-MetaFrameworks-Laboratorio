'use client'
import React, { useState } from "react"
import styles from './search.module.scss'
import { House } from "#pods/house_list/api/api_model.js"

interface Props {
    houses:House[],
    setHouseFilter: React.Dispatch<React.SetStateAction<House[]>>
}
export const Search:React.FC<Props> = (props) => {
    const {setHouseFilter,houses} = props

    const [location, setLocation] = useState<string>("")
    const [bedrooms, setBedrooms] = useState<string>("")

    const handleFilter = (e:React.MouseEvent<HTMLButtonElement, MouseEvent>) => {
        e.preventDefault()
        const guest = Number(bedrooms)
        if(location.trim() === "" && guest === 0){
            setHouseFilter(houses)
            return
        }

 
       
        setHouseFilter(houses
            .filter((house) => house.city.toLocaleLowerCase().includes(location.toLocaleLowerCase()))
            .filter((houseBed) => {
                if(guest === 0)return true
                
                if(guest === 5) return houseBed.bedrooms >= guest
                
                return houseBed.bedrooms === guest
            }))

       
        
    }

    return (
        <form className={styles.search_container} role="search" aria-label="Buscar alojamientos">

            <div className={styles.search_container_field}>
      
                <span className={styles.search_bar_field_icon} aria-hidden="true">
               
                <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.8">
                    <path d="M9 18l-6 3V6l6-3 6 3 6-3v15l-6 3-6-3z" />
                    <path d="M9 3v15M15 6v15" />
                </svg>
                </span>

                <div className={styles.search_container_field_content}>
                    <label htmlFor="destino" className={styles.search_container_field_content_label}>Destino</label>
                    <input
                        id="destino"
                        name="destino"
                        type="text"
                        onChange={(e) => setLocation(e.target.value)}
                        className={styles.search_container_field_content_input}
                        placeholder="Ej. Barcelona, Madrid..."
                        
                    />
                </div>
            </div>

          
            <div className={styles.search_container_field}>
          
                <span className={styles.search_container_field_icon} aria-hidden="true">
                    <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.8">
                        <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
                        <circle cx="9" cy="7" r="4" />
                        <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
                        <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                    </svg>
                </span>

                <div className={styles.search_container_field_content}>
                    <label htmlFor="bedrooms" className={styles.search_container_field_content_label}>¿Cuantas habitaciones?</label>
                  
                    <select 
                        id="bedrooms" 
                        name="bedrooms"
                        onChange={(e) => setBedrooms(e.target.value)} 
                        className={styles.search_container_field_content_input}>
                        
                        <option defaultValue="0" selected></option>
                        <option value="1">1 habitacion</option>
                        <option value="2">2 habitaciones</option>
                        <option value="3">3 habitaciones</option>
                        <option value="4">4 habitaciones</option>
                        <option value="5">5 o más habitacion</option>
                    </select>
                </div>
            </div>

            
            <button 
                type="submit" 
                className={styles.search_container_submit}
                onClick={(e) => handleFilter(e)} 
               >
                Buscar
            </button>
        </form>
    )
}