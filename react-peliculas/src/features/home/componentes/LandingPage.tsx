import { useEffect,useState } from "react";
import ListadoDePeliculas from "../../peliculas/componentes/ListadoDePeliculas";
import type Pelicula from "../../peliculas/modelos/peliculaCreacion.model";

export default function LandingPage(){

    
      const[peliculas, setPeliculas]= useState<AppState>({})
      
      useEffect(()=>{
           setTimeout(()=>{
               const peliculaCines:Pelicula[]=[{
      id:1,
      titulo:'Sonic 3',
      poster:'https://upload.wikimedia.org/wikipedia/en/f/f2/Sonic_the_Hedgehog_3_film_poster.jpg',
     sinopsis:'El erizo azul'
    },{
        id:2,
        titulo:'Avatar 1',
        poster:'https://upload.wikimedia.org/wikipedia/en/d/d6/Avatar_%282009_film%29_poster.jpg',
        sinopsis:'Los pitufos azules en otro planeta 1'
      },{
         id:3,
        titulo:'Avatar:El camino del agua',
        poster:'https://upload.wikimedia.org/wikipedia/en/5/54/Avatar_The_Way_of_Water_poster.jpg',
        sinopsis:'otra vez los pitufos'
      },{
          id:4,
        titulo:'Avatar:fuego y ceniza',
        poster:'https://upload.wikimedia.org/wikipedia/en/thumb/9/95/Avatar_Fire_and_Ash_poster.jpeg/250px-Avatar_Fire_and_Ash_poster.jpeg',
        sinopsis:'otra de los pitudos'
      }]
      const proximosEstrenos:Pelicula[]=[
         {
          id:7,
        titulo:'Predator: Prey',
        poster:'https://upload.wikimedia.org/wikipedia/en/thumb/f/f4/Prey_2022_poster.png/250px-Prey_2022_poster.png'
     ,sinopsis:'otra de aliens locos'
      },
      {
          id:6,
        titulo:'Alien romulus',
        poster:'https://upload.wikimedia.org/wikipedia/en/thumb/c/cb/Alien_Romulus_2024_%28poster%29.jpg/250px-Alien_Romulus_2024_%28poster%29.jpg',
        sinopsis:'alien asesino'
      },
      {
          id:5,
        titulo:'Predator: badlands',
        poster:'https://upload.wikimedia.org/wikipedia/en/thumb/9/90/Predator_Badlands_Poster.jpg/250px-Predator_Badlands_Poster.jpg',
        sinopsis:'malo malote'
      }]
      setPeliculas({peliculaCines,proximosEstrenos})
    
           },1000)
      },[])
    
    
    return(
    
    <>
   <h3>Peliculas en Cine</h3>
   <ListadoDePeliculas peliculas={peliculas.peliculaCines}/>
   <h3>Proximos Estrenos</h3>
   <ListadoDePeliculas peliculas={peliculas.proximosEstrenos}/>
   
    
    </>)
}

interface AppState{
  peliculaCines?:Pelicula[];
  proximosEstrenos?:Pelicula[];
}