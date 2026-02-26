import type { SubmitHandler } from "react-hook-form";
import FormularioCine from "./FormularioCine";
import type { CineCreacion } from "../modelo/CineCreacion.model";

export default function CrearCine(){

    const onSubmit:SubmitHandler<CineCreacion>=async(data)=>{
      console.log(data);
      await new Promise(resolve=>setTimeout(resolve,2000));
      console.log('listo')
    };
    
    return (

        <>
        <h3>Crear cine</h3>
        <FormularioCine onSubmit={onSubmit}></FormularioCine>
        </>
    )
}