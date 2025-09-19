import { useState } from "react";
import CuponDescuento from "../assets/CuponDescuento";

export default function Pago({ carrito, onPagar }) {
  const [cupon, setCupon] = useState("");
  const [descuento, setDescuento] = useState(0);

  const total = carrito.reduce((acc, item) => acc + item.price * item.cantidad, 0);
  const totalConDescuento = total - descuento;

  return (
    <div>
      <h2>Pagar</h2>
      <ul>
        {carrito.map((item) => (
          <li key={item.cartId}>{item.name} ({item.cantidad}) = ${item.price * item.cantidad}</li>
        ))}
      </ul>
      <CuponDescuento cupon={cupon} setCupon={setCupon} setDescuento={setDescuento} />
      <p>Total: ${totalConDescuento}</p>
      <button onClick={onPagar}>Confirmar pago</button>
    </div>
  );
}