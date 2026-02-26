import Cargando from "./Cargando";

export default function ListadoGenerico<T>(props:ListadoGenericoProps<T>){


if(!props.listado){
    return <Cargando></Cargando>

}else if(props.listado.length===0){
    return 'NADA QUE MOSTRAR...'

}else{
     return props.children;
}
   
}

interface ListadoGenericoProps<T>{
    listado: T[] | undefined;
    children: React.ReactNode;
}