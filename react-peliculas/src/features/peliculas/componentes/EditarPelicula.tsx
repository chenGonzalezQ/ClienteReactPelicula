import { useEffect, useState } from "react";
import { useParams } from "react-router-dom"
import type PeliculaCreacion from "../modelos/peliculaCreacion.model";
import FormularioPelicula from "./FormularioPelicula";
import type { SubmitHandler } from "react-hook-form";
import Cargando from "../../../componentes/Cargando";
import type Genero from "../../generos/modelo/Genero.model";
import type Cine from "../../cines/modelo/Cine.model";
import type ActorPelicula from "../modelos/ActorPelicula.model";

export default function EditarPelicula(){

    const {id}= useParams();
    const[modelo,setModelo]=useState<PeliculaCreacion|undefined>(undefined)

    useEffect(()=>{
        console.log('hola desde el useEffect')
      setTimeout(()=>{
   setModelo({titulo:"casa" + id ,fechaLanzamiento:'2025-01-20', trailer:'A', poster:'https://upload.wikimedia.org/wikipedia/commons/thumb/5/52/Spider-Man.jpg/330px-Spider-Man.jpg'});
 
      },500)
  
    },[id])
   
    const onSubmit:SubmitHandler<PeliculaCreacion>=async(data)=>{
                console.log('Editando genero')
                    console.log(data)
                    await new Promise((resolve)=>
                 setTimeout(resolve,2000)
                    );
                console.log('listo')
                
            };

            const generosSeleccionados:Genero[]=[{id:1, nombre:'Accion'}];
            const generosNoSeleccionados:Genero[]=[
           
            {id:2, nombre:'Drama'},
            {id:3, nombre:'Ficcion'}
            
            ]
     const cinesSeleccionados:Cine[]=[{id:1, nombre:'a', latitud:12,longitud:34}];
     const cinesNoSeleccionados:Cine[]=[
     
     {id:2, nombre:'b',latitud:12,longitud:34},
     {id:3, nombre:'c',latitud:12,longitud:34}
     
     ]

     const actoresSeleccionados:ActorPelicula[]=[
         {id:1,nombre:'ppepe',foto:'https://upload.wikimedia.org/wikipedia/commons/thumb/5/52/Spider-Man.jpg/330px-Spider-Man.jpg'}
     ];
    return (
        <>
        <h3>Editar pelicula</h3>
        <p>El id de la pelicula es {id}</p>
        {modelo ?  <FormularioPelicula modelo={modelo} 
        onSubmit={onSubmit}
        generosNoSeleccionados={generosNoSeleccionados} 
        generosSeleccionados={generosSeleccionados} 
        cinesNoSeleccionados={cinesNoSeleccionados}
        cinesSeleccionados={cinesSeleccionados}
        actoresSeleccionados={actoresSeleccionados}
        /> : <Cargando></Cargando>}
       
        </>
    )
}