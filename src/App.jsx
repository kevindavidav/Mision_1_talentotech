import { useState } from "react";

import Encabezado from "./assets/Encabezado";
import Catalogo from "./Paginas/Catalogo";
import Pago from "./Paginas/Pago";
import Exito from "./Paginas/Exito";
import Carrito from "./assets/Carrito";

function App() {
  const [carrito, setCarrito] = useState([]);
  const [pagina, setPagina] = useState("catalogo");


  const agregar = (producto, cantidad) => {
    setCarrito((prevCarrito) => {
      const existente = prevCarrito.find((item) => item.id === producto.id);
      if (existente) {

        return prevCarrito.map((item) =>
          item.id === producto.id
            ? { ...item, cantidad: item.cantidad + cantidad }
            : item
        );
      } else {
        // Si no existe, lo agrega con la cantidad
        return [
          ...prevCarrito,
          { ...producto, cantidad, cartId: Date.now() + Math.random() },
        ];
      }
    });
  };


  const irAPago = () => setPagina("pago");

  const pagoExitoso = () => {
    setPagina("exito");
    setCarrito([]);
  };

  return (
    <>
      <Encabezado />
      {pagina === "catalogo" && (
        <>
          <Catalogo agregar={agregar} />
          <Carrito carrito={carrito} />
          <button
            onClick={irAPago}
            disabled={carrito.length === 0}
            style={{ margin: "1rem" }}
          >
            Ir a pagar
          </button>
        </>
      )}
      {pagina === "pago" && (
        <Pago carrito={carrito} onPagar={pagoExitoso} />
      )}
      {pagina === "exito" && <Exito />}
    </>
  );
}

export default App;