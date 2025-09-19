import { useState } from "react";
import "./Producto.css";

export default function Producto({ producto, agregar }) {
  const [cantidad, setCantidad] = useState(1);

  const handleAgregar = () => {
    agregar(producto, cantidad);
    setCantidad(1); // opcional: reinicia la cantidad después de agregar
  };

  return (
    <div className="box">
      <h3>{producto.name}</h3>
      <div className="info">
        <p>Precio: ${producto.price}</p>
        <input
          className="input-cantidad"
          type="number"
          min="1"
          value={cantidad}
          onChange={e => setCantidad(Number(e.target.value))}
          style={{ width: "60px", marginRight: "8px" }}
        />
        <button onClick={handleAgregar}>Agregar al carrito</button>
      </div>
    </div>
  );
}