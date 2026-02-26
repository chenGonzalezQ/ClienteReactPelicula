import type Pelicula from "../modelos/peliculaCreacion.model"
import PeliculaIndividual from "./PeliculaIndividual";
import styles from './ListadoDePeliculas.module.css'
import ListadoGenerico from "../../../componentes/ListadoGenerico";



export default function ListadoDePeliculas({peliculas}:ListadoDePeliculasProps){



  return(
     <ListadoGenerico<Pelicula> listado={peliculas}>
        <div className={styles.contenedor}>
            {peliculas?.map(pelicula=> <PeliculaIndividual key={pelicula.id} pelicula={pelicula} onClick={()=>alert(pelicula.sinopsis)}/>)}
        </div>
         </ListadoGenerico>
    )


   

   
    
   
}
interface ListadoDePeliculasProps{
    peliculas?:Pelicula[];
}