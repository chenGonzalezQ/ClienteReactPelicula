import { useNavigate } from "react-router-dom"
import Boton from "../../../componentes/Boton";

export default function IndiceCines(){

    const navigate= useNavigate();
    return (
    <>
    <h3>Indice cines</h3>
    <Boton onClick={()=>navigate('/cines/crear')}>Crear cine</Boton>
    </>    
    )
}