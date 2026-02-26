import type Pelicula from "../modelos/peliculaCreacion.model";
import styles from './peliculaIndividual.module.css'


export default function PeliculaIndividual(props:PeliculaIndividualProps){

    const construirLink=()=> `/pelicula/${props.pelicula.id}`;

    return(
        <>
        <div className={styles.tarjeta} onClick={props.onClick}>
            <a href={construirLink()}>
                <img alt="Poster" src={props.pelicula.poster}></img>
            </a>
            <p>
                <a href={construirLink()}>
                    {props.pelicula.titulo}
                </a>
            </p>
        </div>
        </>
    )
}

interface PeliculaIndividualProps{
    pelicula:Pelicula;
    onClick?:()=>void;
}