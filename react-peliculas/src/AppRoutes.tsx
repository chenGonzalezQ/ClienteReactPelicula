import { Route, Routes } from "react-router-dom";
import LandingPage from "./features/home/componentes/LandingPage";
import IndiceGeneros from "./features/generos/componentes/IndiceGeneros";
import CrearGeneros from "./features/generos/componentes/CrearGeneros";
import EditarGenero from "./features/generos/componentes/EditarGenero";
import CrearActor from "./features/actores/componentes/CrearActor";
import EditarActor from "./features/actores/componentes/EditarActor";
import CrearCine from "./features/cines/componentes/CrearCine";
import EditarCine from "./features/cines/componentes/EditarCine";
import CrearPelicula from "./features/peliculas/componentes/CrearPelicula";
import EditarPelicula from "./features/peliculas/componentes/EditarPelicula";
import IndiceActores from "./features/actores/componentes/IndiceActores";
import IndiceCines from "./features/cines/componentes/IndiceCines";
import RutaNoEncontrada from "./componentes/RutaNoEncontrada";
import FiltrarPeliculas from "./features/peliculas/componentes/FiltrarPeliculas";

export default function AppRoutes(){

    return(
    <>
    <Routes>
    <Route path="/" element={<LandingPage></LandingPage>}></Route>
    <Route path="/generos" element={<IndiceGeneros></IndiceGeneros>}></Route>
    <Route path="/generos/crear" element={<CrearGeneros></CrearGeneros>}></Route>
    <Route path="/generos/editar/:id" element={<EditarGenero></EditarGenero>}></Route>
    
    <Route path="/actores/crear" element={<CrearActor></CrearActor>}></Route>
    <Route path="/actores/editar/:id" element={<EditarActor></EditarActor>}></Route>
    <Route path="/actores" element={<IndiceActores></IndiceActores>}></Route>
    
    <Route path="/cines/crear" element={<CrearCine></CrearCine>}></Route>
    <Route path="/cines/editar/:id" element={<EditarCine></EditarCine>}></Route>
    <Route path="/cines" element={<IndiceCines></IndiceCines>}></Route>

    <Route path="/peliculas/crear" element={<CrearPelicula></CrearPelicula>}></Route>
    <Route path="/peliculas/editar/:id" element={<EditarPelicula></EditarPelicula>}></Route>

    <Route path="*" element={<RutaNoEncontrada></RutaNoEncontrada>}></Route>
    <Route path="/peliculas/filtrar" element={<FiltrarPeliculas></FiltrarPeliculas>}></Route>
   </Routes>
    </>)
}