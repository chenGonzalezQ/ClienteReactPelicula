import { useForm, type SubmitHandler } from "react-hook-form"
import Boton from "../../../componentes/Boton"
import type Genero from "../../generos/modelo/Genero.model"

export default function FiltrarPeliculas(){

    const valorInicial:FormType={
    titulo:'',
    generoId:0,
    proximosEstrenos:false,
    enCines:false

    }

    const{register,handleSubmit,reset,formState:{isSubmitting}}= useForm<FormType>({
        defaultValues:valorInicial
    });

    const listaGenero:Genero[]=[
        {id:1,nombre:'terror' },
        {id:2,nombre:'drama' },
        {id:3,nombre:'fantasia' },
        {id:4,nombre:'aventura' }
    
    ]

    const onSubmit:SubmitHandler<FormType>= async(data)=>{
        console.log('filtrando...')
        await new Promise(resolve=>setTimeout(resolve,1000));
        console.log(data)
    }


    
    return(<>
    <h3>Filtro de peliculas</h3>
    <form onSubmit={handleSubmit(onSubmit)}
    
    className="row row-cols-lg-auto g-3 align-items-center">
        <div className="col-12">
            <input id="titulo" placeholder="Titulo de la pelicula" autoComplete="off" className="form-control" 
            {...register('titulo')}/>


        </div>
   <div className="col-12">
    <select className="form-select" {...register('generoId')}>
        <option value="0">--Seleccione Genero--</option>
        {listaGenero.map(genero=> <option key={genero.id} value={genero.id}>{genero.nombre}</option>)}
    </select>

   </div>
   <div className="col-12">
    <div className="form-check">
        <input type="checkbox" className="form-check-input" id="proximosEstrenos" {...register('proximosEstrenos')}></input>
    <label htmlFor="proximosEstrenos">Proximos estrenos</label>
    </div>

   </div>
   
   <div className="col-12">
    <div className="form-check">
        <input type="checkbox" className="form-check-input" id="enCines" {...register('enCines')}></input>
    <label htmlFor="enCines">En cartelera</label>
    </div>

   </div>
   <div className="col-12">
    <Boton disabled={isSubmitting} type="submit">{isSubmitting? 'Filtrando':'Filtrar'}</Boton>
    <Boton onClick={()=>reset()}className="btn btn-danger ms-2">Limpiar</Boton>
   </div>
    </form>
    </>)
}

interface FormType{
titulo:string,
generoId:number,
proximosEstrenos:boolean,
enCines:boolean
}