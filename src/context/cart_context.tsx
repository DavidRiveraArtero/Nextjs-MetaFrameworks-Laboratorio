'use client'

import React, { createContext, useContext, useState } from 'react'
import type { House } from '#pods/house_list/api/'

type Reserva = {
  house: House;
  totalPrice: number;
};

interface CartContextValue {
  reservas: Reserva[];
  addReserva: (house: House) => void;
  removeReserva: (house: House) => void;
}

const CartContext = createContext<CartContextValue | null>(null)

export const CartProvider = ({ children }: { children: React.ReactNode }) => {
  const [reservas, setReservas] = useState<Reserva[]>([]);

  function addReserva(house: House) {
    setReservas((prev) => {
        const existeReserva = prev.find((r) => r.house.id === house.id);
        if(existeReserva) return [...prev]
        return [...prev, { house, totalPrice: house.price }];
    });
  }

  function removeReserva(house: House) {
    setReservas((prev) => prev.filter((r) => r.house.id !== house.id));
  }

  return (
    <CartContext.Provider value={{ reservas, addReserva, removeReserva }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart debe usarse dentro de un CartProvider");
  }
  return context;
};