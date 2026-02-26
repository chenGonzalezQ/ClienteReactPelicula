
import {  type SubmitHandler } from "react-hook-form";
import type GeneroCreacion from "../modelo/GeneroCreacion.model";
import FormularioGenero from "./FormularioGenero";

export default function CrearGeneros(){

  
    const onSubmit:SubmitHandler<GeneroCreacion>=async(data)=>{
        console.log(data)
        await new Promise((resolve)=>
     setTimeout(resolve,2000)
        );
    console.log('listo')
    
};
    return (<>
    
    <h3>Crear genero</h3>
   <FormularioGenero onSubmit={onSubmit}></FormularioGenero>
    </>)
}

