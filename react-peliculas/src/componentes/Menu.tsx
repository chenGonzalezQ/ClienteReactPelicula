import { NavLink } from "react-router-dom";

export default function Menu(){

    return(
        <nav className="navbar navbar-expand-lg navbar-light bg-light">
    <div className="container-fluid">
        <a className="navbar-brand" href="#">Logo</a>
        <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
            <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse" id="navbarNav">
            <ul className="navbar-nav">
                <li className="nav-item">
                    <NavLink className="nav-link" to="/">Home</NavLink>
                </li>

                <li className="nav-item">
                   <NavLink className="nav-link" to="/generos">
                                Generos
                            </NavLink>
                </li>
                <li className="nav-item">
                   <NavLink className="nav-link" to="/actores">
                                Actores
                   </NavLink>
                </li>
                <li className="nav-item">
                   <NavLink className="nav-link" to="/cines">
                                Cines
                   </NavLink>
                </li>
                <li className="nav-item">
                   <NavLink className="nav-link" to="/peliculas/crear">
                                Crear Pelicula
                            </NavLink>
                </li>
                 <li className="nav-item">
                   <NavLink className="nav-link" to="/peliculas/filtrar">
                                Filtrar Pelicula
                            </NavLink>
                </li>
                    
            </ul>
        </div>
    </div>
</nav>

    )
}