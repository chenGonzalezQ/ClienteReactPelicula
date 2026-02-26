export default function Boton(props:BotonProps){

    return (<>
    <button className={props.className ?? 'btn btn-primary'} onClick={props.onClick} type={props.type??'button'} disabled={props.disabled??false}> 
 {props.children} 
    </button>
    </>)
}

interface BotonProps{
    children?:React.ReactNode;
    onClick?:()=>void;
    type?:'submit' | 'button' | 'reset';
    disabled?:boolean,
    className?:string
}