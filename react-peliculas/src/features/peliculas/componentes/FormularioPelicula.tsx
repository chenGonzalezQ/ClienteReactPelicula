import { useForm, type SubmitHandler } from "react-hook-form";
import type PeliculaCreacion from "../modelos/peliculaCreacion.model"
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from 'yup';
import { primeraLetraMayuscula } from "../../../validaciones/Validaciones";
import SelectorImagen from "../../../componentes/SelectorImagen";
import Boton from "../../../componentes/Boton";
import { NavLink } from "react-router-dom";
import SelectorMultiple from "../../../componentes/selectorMultiple/SelectorMultiple";
import type Genero from "../../generos/modelo/Genero.model";
import type SelectorMultipleModel from "../../../componentes/selectorMultiple/SelectorMultipleModel.model";
import { useState } from "react";
import type Cine from "../../cines/modelo/Cine.model";
import TypeAheadActores from "./TypeAheadActores";

import type ActorPelicula from "../modelos/ActorPelicula.model";

export default function FormularioPelicula(props:FormularioPeliculaProps){

      const imagenActual:string | undefined= props.modelo?.poster ? props.modelo.poster as string : undefined;


    const {register, handleSubmit, setValue, formState:{errors,isValid,isSubmitting}}=useForm<PeliculaCreacion>({
    resolver:yupResolver(reglasDeValidacion),
    mode:"onChange",
    defaultValues:props.modelo?? {titulo:'', fechaLanzamiento:''}
    })

    const mapear=(arreglo:{id:number,nombre:string}[]):SelectorMultipleModel[]=>{
        return arreglo.map(valor=>{
             return {llave: valor.id, descripcion:valor.nombre}
        })
    }

    const[generosSeleccionados,setGenerosSeleccionados]=useState(mapear(props.generosSeleccionados))
    const[generosNoSeleccionados,setGenerosNoSeleccionados]=useState(mapear(props.generosNoSeleccionados))

    const[cinesSeleccionados,setCinesSeleccionados]=useState(mapear(props.cinesSeleccionados))
    const[cinesNoSeleccionados,setCinesNoSeleccionados]=useState(mapear(props.cinesNoSeleccionados))

    const[actoresSeleccionados,setActoresSeleccionados]=useState(props.actoresSeleccionados)

    const onSubmit:SubmitHandler<PeliculaCreacion>=(data)=>{
        data.generosIds= generosSeleccionados.map(x=>x.llave)
       data.cinesIds=cinesSeleccionados.map(x=>x.llave)
       data.actores=actoresSeleccionados;
        props.onSubmit(data);

    }
    return (
        <>
<form onSubmit={handleSubmit(onSubmit)}>
<div className="form-group">
 <label htmlFor="titulo">Nombre</label>
 <input type="text" id="titulo" autoComplete="off" className="form-control"{...register('titulo')}/>
 {errors.titulo && <p className="error">{errors.titulo.message}</p>}
</div>
<div className="form-group">
 <label htmlFor="fechaLanzamiento">Fecha de Lanzamiento</label>
 <input type="date" id="fechaLanzamiento" autoComplete="off" className="form-control"{...register('fechaLanzamiento')}/>
 {errors.fechaLanzamiento && <p className="error">{errors.fechaLanzamiento.message}</p>}
</div>
<div className="form-group">
 <label htmlFor="trailer">Trailer</label>
 <input type="text" id="trailer" autoComplete="off" className="form-control"{...register('trailer')}/>
 {errors.trailer && <p className="error">{errors.trailer.message}</p>}
</div>
 <SelectorImagen label={"foto"} imagenURL={imagenActual} imagenSeleccionada={poster=>setValue('poster',poster)}/>
    <div className="mt-3">
    <Boton type="submit" disabled={!isValid || isSubmitting}>{isSubmitting? 'Enviando':'Enviar'}</Boton>
    <NavLink className="btn btn-secundary ms-2" to="/actores">Cancelar</NavLink>
  </div>
  <div className="form-group">
    <div className="form-group">
   
        <TypeAheadActores
       
            actores={actoresSeleccionados}
            onAdd={actores=>{
                setActoresSeleccionados(actores)
            }}
             onRemove={actor=>{
            const actores= actoresSeleccionados.filter(x=>x.id===actor.id);
            setActoresSeleccionados(actores)
        }}
        
        />
    </div>
   <label>Generos:</label>
   <SelectorMultiple seleccionados={generosSeleccionados} noSeleccionados={generosNoSeleccionados}
   onChange={(seleccionados,noSeleccionados)=>{
          setGenerosSeleccionados(seleccionados);
          setGenerosNoSeleccionados(noSeleccionados)
    
   }}/>

  </div>
  <div className="form-group">
   <label>Cines:</label>
   <SelectorMultiple seleccionados={cinesSeleccionados} noSeleccionados={cinesNoSeleccionados}
   onChange={(seleccionados,noSeleccionados)=>{
          setCinesSeleccionados(seleccionados);
          setCinesNoSeleccionados(noSeleccionados)
    
   }}/>

  </div>
</form>
        </>
    )
}

interface FormularioPeliculaProps{
    modelo?:PeliculaCreacion;
    onSubmit: SubmitHandler<PeliculaCreacion>
    generosSeleccionados:Genero[];
    generosNoSeleccionados:Genero[];
     cinesSeleccionados:Cine[];
     cinesNoSeleccionados:Cine[];
     actoresSeleccionados:ActorPelicula[];
}

const reglasDeValidacion= yup.object({
    titulo:yup.string().required('El nombre es obligatorio').test(primeraLetraMayuscula()),
    fechaLanzamiento:yup.string().required('Fecha requerida')
})