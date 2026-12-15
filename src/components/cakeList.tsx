import {useEffect, useState} from "react"

export default function CakeList() {
    type CakeType = "chocolate" | "strawberry" | "drummer"

    interface Cake {
        id: number;
        name: string;
        price: number;
        meret: number;
        fajta: CakeType;
        lcatoseFree: boolean
    }
    const API = "http://localhost:3000/cakes"
    const [cakes, setCakes] = useState<Cake[]>([])

    useEffect ( () => {
        const adatLekeres = async () => {
            try {
                const response = await fetch(API)
                if (!response.ok){
                    throw new Error("hiba")
                }
                const data: Cake[] = await response.json();
                setCakes(data)

            } catch(err){
                console.log(err)
            }
        }
        adatLekeres();
    }, [])
    return(
    <>
    <h2>setemenye listaja</h2>
        {cakes.map((cake)=>(<p>{cake.name}</p>))}
    </>
    )
}