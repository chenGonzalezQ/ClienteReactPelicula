import { useEffect } from "react";
import { Navigate, useLocation } from "react-router-dom"

export default function RutaNoEncontrada(){

    const location= useLocation();

    useEffect(()=>{
        console.log(`Ruta no encontrada ${location.pathname}`)
    })

    return <Navigate to="/"></Navigate>
    
    
    
}