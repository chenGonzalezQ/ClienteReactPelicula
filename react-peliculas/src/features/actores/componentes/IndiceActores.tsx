import { useNavigate } from "react-router-dom";
import Boton from "../../../componentes/Boton";

export default function IndiceActores(){

    const navigate=useNavigate();
    return(
        <>
        <h3>Indice de actores</h3>
         <Boton onClick={()=>navigate('/actores/crear')}>Crear actor</Boton>
        </>
    )
}