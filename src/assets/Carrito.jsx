export default function Carrito({ carrito }) {
    const total = carrito.reduce((acc, item) => acc + item.price * (item.cantidad || 1), 0);

    return (
        <div style={{ marginTop: "20px" }}>
            <h2>Carrito</h2>
            {carrito.length === 0 ? (
                <p>El carrito está vacío.</p>
            ) : (
                <ul>
                    {carrito.map((item) => (
                        <li key={item.cartId}>
                            {item.name} - ${item.price} x {item.cantidad || 1} = ${item.price * (item.cantidad || 1)}
                        </li>
                    ))}
                </ul>
            )}
            <p><strong>Total: ${total}</strong></p>
        </div>
    );
}