

const Carrito = ({ lista_carrito, onBorrarProducto, onComprar}) => {
    
    const total = lista_carrito.reduce((acc, producto) => {
        return acc + (producto.price * producto.cantidad);
        }, 0);
    
    return (
        <div>
      {lista_carrito.map((producto, index) => (
        <div key={index} className="d-flex justify-content-around align-items-center mb-2 border-bottom border-dark">
          <p>
            {producto.name} x{producto.cantidad}
          </p>
          <button onClick={() => onBorrarProducto(producto.code)}>
            x
          </button>
        </div>
      ))}
      <p>Total: ${total}</p>
      <button onClick={onComprar}>
        Comprar
    </button>
    </div>
    )

}

export default Carrito