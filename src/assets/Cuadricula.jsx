import Producto from "./Producto";

export default function Cuadricula({ productos, agregar }) {
    return (
        <div className="cuadricula">
            {productos.map((product) => (
                <Producto key={product.id} producto={product} agregar={agregar} />
            ))}
        </div>
    );
}