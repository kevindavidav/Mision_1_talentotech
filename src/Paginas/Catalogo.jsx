import Cuadricula from "../assets/Cuadricula";
import productos from "../Datos/Productos";

export default function Catalogo({ agregar }) {
  return (
    <div>
      <h2>Catálogo</h2>
      <Cuadricula productos={productos} agregar={agregar} />
    </div>
  );
}