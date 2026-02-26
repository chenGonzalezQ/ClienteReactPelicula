import { useEffect, useState } from "react";
import { useParams } from "react-router-dom"
import type GeneroCreacion from "../modelo/GeneroCreacion.model";
import FormularioGenero from "./FormularioGenero";
import type { SubmitHandler } from "react-hook-form";
import Cargando from "../../../componentes/Cargando";

export default function EditarGenero(){

    const {id} = useParams();
  const[modelo,setModelo]=useState<GeneroCreacion|undefined>(undefined);

    useEffect(()=>{
    const timerId=setTimeout(()=>{
        setModelo({nombre:'DRAMA' + id})
    },1000)

   return()=> clearTimeout(timerId)
    },[id])

     const onSubmit:SubmitHandler<GeneroCreacion>=async(data)=>{
        console.log('Editando genero')
            console.log(data)
            await new Promise((resolve)=>
         setTimeout(resolve,2000)
            );
        console.log('listo')
        
    };
    return (<>
    
    <h3>Editar genero</h3>
    <p>El id del genero es {id}</p>
    {modelo? <FormularioGenero modelo={modelo} onSubmit={onSubmit}/>  : <Cargando/>}
    
    </>)
}