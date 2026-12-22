import Link from "next/link";
import React from "react";
import "./header.scss"
export const HeaderComponent:React.FC = () => {
    return (
        <header className="header">
            <h1>RuralClick</h1>
            <nav className="header_nav_link">
                <Link href="/">Houses</Link>
                <Link href="/booking">Reservas</Link>
            </nav>
        </header>
    )
}

