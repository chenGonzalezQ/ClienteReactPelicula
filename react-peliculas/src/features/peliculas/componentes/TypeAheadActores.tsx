
import { Typeahead } from "react-bootstrap-typeahead";

import type { Option } from "react-bootstrap-typeahead/types/types";
import type ActorPelicula from "../modelos/ActorPelicula.model";
import { useState } from "react";

export default function TypeAheadActores(props:TypeAheadActoresProps){


  const actores:ActorPelicula[]=[
    {id:1,nombre:'ppepe',foto:'https://upload.wikimedia.org/wikipedia/commons/thumb/5/52/Spider-Man.jpg/330px-Spider-Man.jpg'},
    {id:2,nombre:'Ana',foto:'https://upload.wikimedia.org/wikipedia/en/thumb/9/90/Predator_Badlands_Poster.jpg/250px-Predator_Badlands_Poster.jpg'},
    {id:3,nombre:'Chen',foto:'https://upload.wikimedia.org/wikipedia/en/thumb/c/cb/Alien_Romulus_2024_%28poster%29.jpg/250px-Alien_Romulus_2024_%28poster%29.jpg'},
]


const[elementoArrastrado,setElementoArrastrado]=useState<ActorPelicula | undefined>(undefined)
const seleccion:ActorPelicula[]=[];
// aqui se coloca lo que selecciona el usuario

const manejarDragStar =(actor:ActorPelicula)=>{
  setElementoArrastrado(actor);
}

const manejarDragOver=(actor:ActorPelicula)=>{
   if(!elementoArrastrado|| actor.id===elementoArrastrado.id){
     return;
   }
   const actores= [...props.actores]
   const indiceDesde= actores.findIndex(x=>x.id===elementoArrastrado.id)
   const indiceHasta= actores.findIndex(x=>x.id===actor.id)

   if(indiceDesde!== -1 && indiceHasta!== -1){
    [actores[indiceDesde],actores[indiceHasta]]= [actores[indiceHasta],actores[indiceDesde]]
    props.onAdd(actores)

   }
}

    return (
        <>
        <label>Actores</label>
       <Typeahead
       id="typeahead"
       onChange={(actores:Option[])=>{
       const actorSeleccionado=actores[0] as ActorPelicula
       if(props.actores.findIndex(x=> x.id===actorSeleccionado.id)===-1){
             props.onAdd([...props.actores,actorSeleccionado])
       }

       }}
       
       options={actores}
       labelKey={(opcion:Option)=>{
        const actor = opcion as ActorPelicula
        return actor.nombre
       }}
       filterBy={['nombre']}
       placeholder="Escriba el nombre del actor"
       minLength={2}
       flip={true}
       selected={seleccion}
       renderMenuItemChildren={(opcion:Option)=>{
          const actor = opcion as ActorPelicula
         
          return (
            <>
            <img alt="Imagen actor" 
            src={actor.foto}
            style={{
              height:'64px',
              width:'64px',
              marginRight:'10px'
            }}/>
            <span>{actor.nombre}</span>
            </>
          )

       }}
       />
       <ul className="list-group">
       {props.actores.map(actor=>(
        <li key={actor.id} className="list-group-item d-flex align-items-center"
         draggable={true}
         onDragStart={()=>manejarDragStar(actor)}
         onDragOver={()=>manejarDragOver(actor)}

         >
          <div style={{height:'70px'}}>
            <img style={{height:'60px'}}
            src={actor.foto}
            alt="foto"/>
<div style={{width:'150px',marginLeft:'1rem'}}>
  {actor.nombre} 
</div>

          </div>
          <span role="button" className="badge text-bg-secondary"
          onClick={()=>props.onRemove(actor)}>X</span>
        </li>
       ))}
       </ul>
        </>
    )
}

interface TypeAheadActoresProps{
    actores:ActorPelicula[];
    onAdd(actores:ActorPelicula[]):void;
    onRemove(actor:ActorPelicula):void;

}

