import { useEffect, useState } from "react";
import { useParams } from "react-router-dom"
import type ActorCreacion from "../modelos/ActorCreacion.model";
import type { SubmitHandler } from "react-hook-form";
import FormularioActor from "./FormularioActor";

export default function EditarActor(){

    const {id}=useParams();
    const[modelo,setModelo]=useState<ActorCreacion | undefined>(undefined);

    useEffect(()=>{

        const timerId=setTimeout(() => {
            setModelo({nombre:'Chen' + id, fechaNacimiento:'2011-11-12',foto:'https://upload.wikimedia.org/wikipedia/commons/thumb/2/2c/Elle_Fanning_at_the_2025_Cannes_Film_Festival_%28cropped%29.jpg/250px-Elle_Fanning_at_the_2025_Cannes_Film_Festival_%28cropped%29.jpg'})
        },1000);
      return()=> clearTimeout(timerId)

        
    },[id])

     const onSubmit:SubmitHandler<ActorCreacion>=async(data)=>{
            console.log('Editando genero')
                console.log(data)
                await new Promise((resolve)=>
             setTimeout(resolve,2000)
                );
            console.log('listo')
            
        };
    return(
        <>
       <h3>Editar actor</h3> 
       <p>El id del actor es : {id}</p>
       {modelo? <FormularioActor modelo={modelo} onSubmit={onSubmit}></FormularioActor>: 'Cargando' }
      
       </>
    )
}