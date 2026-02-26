import type { SubmitHandler } from "react-hook-form";
import type PeliculaCreacion from "../modelos/peliculaCreacion.model";
import FormularioPelicula from "./FormularioPelicula";
import type Genero from "../../generos/modelo/Genero.model";
import type Cine from "../../cines/modelo/Cine.model";

export default function CrearPelicula(){

const onSubmit:SubmitHandler<PeliculaCreacion>=async(data)=>{
  console.log(data);
  await new Promise(resolve=>setTimeout(resolve,2000));
  console.log('listo')
};

const generosSeleccionados:Genero[]=[];
const generosNoSeleccionados:Genero[]=[
{id:1, nombre:'Accion'},
{id:2, nombre:'Drama'},
{id:3, nombre:'Ficcion'}

]
const cinesSeleccionados:Cine[]=[];
const cinesNoSeleccionados:Cine[]=[
{id:1, nombre:'a', latitud:12,longitud:34},
{id:2, nombre:'b',latitud:12,longitud:34},
{id:3, nombre:'c',latitud:12,longitud:34}

]


    return (
        <>
        <h3>Crear pelicula</h3>
        <FormularioPelicula onSubmit={onSubmit} generosNoSeleccionados={generosNoSeleccionados}
         generosSeleccionados={generosSeleccionados} cinesSeleccionados={cinesSeleccionados}cinesNoSeleccionados={cinesNoSeleccionados}
        actoresSeleccionados={[]}
        ></FormularioPelicula>
        </>
    )
}