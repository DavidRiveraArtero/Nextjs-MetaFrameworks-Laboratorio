import React from "react";
import { Metadata } from "next";
import { getHouse } from "#pods/house/api/";
import { HouseDetailContainer } from "#pods/house/house_detail.container";


interface Props {
    params: Promise<{houseId: string}>
}



export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { houseId: houseId } = await params;
  const house = await getHouse(houseId);

  return {
    title: house ? `Booking - ${house.name}` : "Booking - Alojamiento",
    description: house?.description,
  };
}


export async function generateStaticParams() {
    return [
        {
            houseId:'1'
        },
        {
            houseId:'2'
        }
    ]
}

const House = async (props: Props) => {
    const params = await props.params
    
    return <HouseDetailContainer houseId={params.houseId}/>
}

export default House