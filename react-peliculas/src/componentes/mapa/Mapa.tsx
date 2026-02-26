import{MapContainer, Marker, TileLayer, useMapEvent} from "react-leaflet";
import type Coordenada from "./Coordenada.model";
import { Popup } from 'react-leaflet';
import { useState } from "react";

export default function Mapa(props:MapaProps){

    const[coordenadas,setCoordenadas]=useState<Coordenada[] | undefined>(props.coordenadas)

    return (
        <MapContainer center={[10.328888231664312, -83.7557109730181]} zoom={14}
        scrollWheelZoom={true} style={{height:'500px'}}
        >
    <TileLayer
       attribution="React peliculas"
       url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
    
    />

        <ClickMapa setPunto={coordenada=>{
       setCoordenadas([coordenada]);

       if(props.lugarSeleccionado)
        props.lugarSeleccionado(coordenada)

        }}></ClickMapa>
  {coordenadas?.map(coordenada => <Marker key={coordenada.lat + coordenada.lng}
    position={[coordenada.lat, coordenada.lng]}>
   
    
         {coordenada.mensaje ? <Popup>{coordenada.mensaje}</Popup>: undefined}
    </Marker>)}
        </MapContainer>
        
        
    )
}

function ClickMapa(props:ClickMapaProps){


      useMapEvent('click',e=>{
         props.setPunto({lat:e.latlng.lat,lng:e.latlng.lng})
      })
    return null;
}

interface ClickMapaProps{
    setPunto: (coordenada:Coordenada) =>void;
}

interface MapaProps{
    lugarSeleccionado?:(coordenada:Coordenada)=>void
    coordenadas?:Coordenada[];
}
