import Background from "./Background.jsx";
import { useState } from "react";
import { useEffect } from "react";

export default function Encabezado() {
  const [fondo, setFondo] = useState("light");
  useEffect(() => {
    document.body.classList.add(fondo);
  }, [fondo]);

  return (
    <>
      <h1>Mini Tienda</h1>
      <Background fondo={fondo} setFondo={setFondo} />
    </>
  );
}