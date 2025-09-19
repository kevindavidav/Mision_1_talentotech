export default function CuponDescuento({ cupon, setCupon, setDescuento }) {
  const aplicarCupon = () => {
    if (cupon === "DESCUENTO10") {
      setDescuento(10);
    } else {
      setDescuento(0);
    }
  };

  return (
    <div>
      <h4>Digite el codigo de descuento</h4>
      <input
        type="text"
        placeholder="Cupón de descuento"
        value={cupon}
        onChange={e => setCupon(e.target.value)}
      />
      <button onClick={aplicarCupon}>Aplicar cupón</button>
    </div>
  );
}