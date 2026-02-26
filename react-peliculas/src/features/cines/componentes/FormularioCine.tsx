import { useForm, type SubmitHandler } from "react-hook-form";
import type { CineCreacion } from "../modelo/CineCreacion.model"
import Boton from "../../../componentes/Boton";
import { NavLink } from "react-router-dom";
import { primeraLetraMayuscula } from "../../../validaciones/Validaciones";
import * as yup from 'yup'
import { yupResolver } from "@hookform/resolvers/yup";
import Mapa from "../../../componentes/mapa/Mapa";
import type Coordenada from "../../../componentes/mapa/Coordenada.model";

export default function FormularioCine(props:FormularioCineProps){

    const{register,handleSubmit,setValue, formState:{isValid,isSubmitting,errors}}=useForm<CineCreacion>({
        resolver:yupResolver(reglasDeValidacion),
        mode:'onChange',
        defaultValues:props.modelo?? {nombreCine:''}

    })
    
    function transformarCoordenadas():Coordenada[]| undefined {

        if(props.modelo){
            const respuesta: Coordenada={
                lat:props.modelo.latitud,
                lng:props.modelo.longitud
            }
   return [respuesta]
        }
        return undefined
    }


    return(
        <>
        <form onSubmit={handleSubmit(props.onSubmit)}>
            <div className="form-group">
       <label htmlFor="nombreCine">Nombre</label>
       <input type="text" id="nombreCine" autoComplete="off" className="form-control" {...register("nombreCine")}></input>
        {errors.nombreCine && <p className="error">{errors.nombreCine.message}</p>}
            </div>
           
            <div className="mt-3">
                <Boton type="submit" disabled={!isValid || isSubmitting}>{isSubmitting? 'Enviando':'Enviar'}</Boton>
                <NavLink className="btn btn-secundary ms-2" to="/cines">Cancelar</NavLink>
              </div>
              <div className="mt-4">
                <Mapa 
                coordenadas={transformarCoordenadas()}
                lugarSeleccionado={coordenada=>{
                  setValue('latitud', coordenada.lat,{
                    shouldValidate:true
                  });
                   setValue('longitud', coordenada.lng,{
                    shouldValidate:true
                  });
                }}/>
              </div>
        </form>
        </>
    )
}

interface FormularioCineProps{
    modelo?: CineCreacion;
    onSubmit: SubmitHandler<CineCreacion>
}

const reglasDeValidacion= yup.object({
    nombreCine:yup.string().required("El nombre es obligatorio").test(primeraLetraMayuscula()),
    latitud:yup.number().required(),
    longitud:yup.number().required()
    
})