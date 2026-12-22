import React from "react";
import "./global.scss"
import { HeaderComponent } from "#components/header";
import { CartProvider } from "#context/cart_context";

interface Props {
    children: React.ReactNode
}

const RootLayout = (props: Props) => {
    const {children} = props
    return (
       
        <html lang="en">
            <body>
                <div className="page">
                    <HeaderComponent/>
                    <CartProvider>
                        <main>{children}</main>
                    </CartProvider>
                </div>
            </body>
        </html>
        
    )
}

export default RootLayout