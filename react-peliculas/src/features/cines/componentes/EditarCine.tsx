import { useParams } from "react-router-dom"
import FormularioCine from "./FormularioCine";
import { useEffect, useState } from "react";
import type { CineCreacion } from "../modelo/CineCreacion.model";
import type { SubmitHandler } from "react-hook-form";
import Cargando from "../../../componentes/Cargando";

export default function EditarCine(){

    const {id}= useParams();
    const[modelo,setModelo]=useState<CineCreacion|undefined>(undefined)
    
    useEffect(()=>{
        setTimeout(()=>{
  setModelo({nombreCine:'Astare', latitud:10.33941962234655, longitud:-83.76083850860597})
        },1000)
    })

    
        const onSubmit:SubmitHandler<CineCreacion>=async(data)=>{
          console.log(data);
          await new Promise(resolve=>setTimeout(resolve,2000));
          console.log('listo')
        };
        
    return (
        <>
        <h3>Editar cine</h3>
        <p>El id del cine es {id}</p>
        {modelo?  <FormularioCine onSubmit={onSubmit} modelo={modelo}></FormularioCine>
        : <Cargando></Cargando>}
       
        </>
    )
}