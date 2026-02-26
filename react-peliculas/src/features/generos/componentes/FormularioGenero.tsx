import { useForm, type SubmitHandler } from "react-hook-form";
import type GeneroCreacion from "../modelo/GeneroCreacion.model"
import * as yup from "yup";
import Boton from "../../../componentes/Boton";
import { NavLink } from "react-router-dom";
import { yupResolver } from "@hookform/resolvers/yup";
import { primeraLetraMayuscula } from "../../../validaciones/Validaciones";

export default function FormularioGenero(props:FormularioGeneroProps){

      const{register, handleSubmit,formState:{errors,isValid,isSubmitting}}= useForm<GeneroCreacion>({
            resolver:yupResolver(reglasDeValidacion),
            mode:'onChange',
            defaultValues:props.modelo ?? {nombre:''}
        });
    
    return(
        <>
         <form onSubmit={handleSubmit(props.onSubmit)}>
        <div className="form-group">
            <label htmlFor="nombre">Nombre</label>
            <input autoComplete="off" className="form-control" {...register('nombre')}/>
            {errors.nombre && <p className="error">{errors.nombre.message}</p>}

        </div>
        <div className="mt-2">
            <Boton type='submit' disabled={!isValid||isSubmitting}>{isSubmitting? 'Enviando':'Enviar'}</Boton>
            <NavLink to="/generos" className="btn btn-secundary ms-2">Cancelar</NavLink>

        </div>
    </form>
        </>
    )
}
interface FormularioGeneroProps{
    modelo?:GeneroCreacion;
    onSubmit:SubmitHandler<GeneroCreacion>
}

const reglasDeValidacion= yup.object({
    nombre:yup.string().required("El nombre es obligatorio").test(primeraLetraMayuscula())
})