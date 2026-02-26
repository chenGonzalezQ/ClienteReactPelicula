import { useState, type ChangeEvent } from "react";

export default function SelectorImagen(props:SelectorImagenProps){


    const[imagenValor,setImagenValor]=useState("")
   const[imagenURL,setImagenURL]= useState(props.imagenURL? props.imagenURL : '');

    const manejarOnChange=(e:ChangeEvent<HTMLInputElement>)=>{

        if(e.currentTarget.files){
            const archivo=e.currentTarget.files[0]
       aBase64(archivo).then(valor=>setImagenValor(valor))
           props.imagenSeleccionada(archivo);
           setImagenURL('')
        }

    }

    const aBase64=(archivo:File)=>{
        return new Promise<string>((resolve,reject)=>{
            const reader= new FileReader();
            reader.readAsDataURL(archivo)
            reader.onload=()=>resolve(reader.result as string)
            reader.onerror=(error)=>reject(error)

        })


    }

    return(
    <>
    <div className="form-group">
        <label>{props.label}</label>
   <div>
    <input type="file" accept=".jpg,.png,.jpeg" onChange={manejarOnChange}/>
   </div>
   {imagenValor ?<div>
   <img src={imagenValor} alt="imagen seleccionada"  style={{ width: "200px", marginTop: "10px", borderRadius: "10px" }}></img>

   </div> : undefined}
    {imagenURL ?<div>
   <img src={imagenURL} alt="imagen del actor"  style={{ width: "200px", marginTop: "10px", borderRadius: "10px" }}></img>

   </div> : undefined}
    </div>
    
    </>
    )
}

interface SelectorImagenProps{
    label:string;
    imagenURL?:string;
    imagenSeleccionada:(file:File)=>void;


}