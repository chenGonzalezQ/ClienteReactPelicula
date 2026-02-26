import { useNavigate } from "react-router-dom";
import Boton from "../../../componentes/Boton";
import { useEffect } from "react";

import clienteApi from "../../../api/clienteAxios";

export default function IndiceGeneros() {
  const navigate = useNavigate();
  useEffect(() => {
    clienteApi.get(`/Genero/ObtenerTodos`).then((res) => console.log(res.data));
  }, []);

  return (
    <>
      <h3>Generos</h3>
      <Boton onClick={() => navigate("/generos/crear")}>Crear Genero</Boton>
    </>
  );
}
