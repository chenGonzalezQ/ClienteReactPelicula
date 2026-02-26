import { useForm, type SubmitHandler } from "react-hook-form"
import type ActorCreacion from "../modelos/ActorCreacion.model"
import Boton from "../../../componentes/Boton";
import { NavLink } from "react-router-dom";
import * as yup from "yup"
import { yupResolver } from "@hookform/resolvers/yup";
import { primeraLetraMayuscula, validarFecha } from "../../../validaciones/Validaciones";
import SelectorImagen from "../../../componentes/SelectorImagen";


export default function FormularioActor(props:FormularioActorProps){


  const{register,handleSubmit,setValue,formState:{errors,isValid, isSubmitting}}=useForm<ActorCreacion>({
   resolver:yupResolver(reglasDeValidacion),
   mode:'onChange',
    defaultValues:props.modelo ?? {nombre:'', fechaNacimiento:''}
  })

  const imagenActual:string | undefined= props.modelo?.foto ? props.modelo.foto as string : undefined;

  // Genera la URL SOLO cuando "foto" cambie
  
    return(
    <>
    <form onSubmit={handleSubmit(props.onSubmit)}>
  <div className="form-group">
    <label htmlFor="nombre">Nombre</label>
    <input type="text" id="nombre" autoComplete="off" className="form-control" {...register("nombre")}/>
    {errors.nombre && <p className="error">{errors.nombre.message}</p>}

  </div>
  <div className="form-group">
    <label htmlFor="fechaNacimiento">Fecha Nacimiento</label>
    <input type="date" id="fechaNacimiento" autoComplete="off" className="form-control mt-2" {...register("fechaNacimiento")}/>
    {errors.fechaNacimiento && <p className="error">{errors.fechaNacimiento.message}</p>}

  </div>
  <SelectorImagen label={"foto"} imagenURL={imagenActual} imagenSeleccionada={foto=>setValue('foto',foto)}/>
   
  <div className="mt-3">
    <Boton type="submit" disabled={!isValid || isSubmitting}>{isSubmitting? 'Enviando':'Enviar'}</Boton>
    <NavLink className="btn btn-secundary ms-2" to="/actores">Cancelar</NavLink>
  </div>
    </form>
    
    
    </>
    )
}

interface FormularioActorProps{
    modelo?:ActorCreacion;
    onSubmit:SubmitHandler<ActorCreacion>
}

const reglasDeValidacion= yup.object({
    nombre:yup.string().required("El nombre es obligatorio").test(primeraLetraMayuscula()),
    fechaNacimiento:yup.string().required("La fecha es obligatoria").test(validarFecha())
})


