import './App.css'
import Product from './components/Product';
import Carrito from './components/Carrito';
import { useState } from 'react';

function App() {

  const [cart, setCart] = useState([]);

  const handleAggProducto = (nuevoProducto) => {
    const productoExistente = cart.find(p => p.code === nuevoProducto);

    if (productoExistente) {
      const nuevoCarrito = cart.map(product =>
        product.code === nuevoProducto
          ? { ...product, cantidad: product.cantidad + 1 }
          : product
      );
      setCart(nuevoCarrito);
    } else {
      const producto = allProducts.find(p => p.code === nuevoProducto);
      setCart([...cart, { ...producto, cantidad: 1 }]);
    }
  };

  const handleBorrarProducto = (productoABorrar) => {
    const producto = cart.find(product => product.code === productoABorrar);

    if (producto.cantidad > 1) {
      setCart(cart.map(product =>
        product.code === productoABorrar
          ? { ...product, cantidad: product.cantidad - 1 }
          : product
      ));
    } else {
      setCart(cart.filter((product) => product.code !== productoABorrar))
    }
    alert(`Se elimino el producto ${producto.name} correctamente`)
  }

  const handleComprar = () => {
    setCart([]);
    alert("Compra realizada con exito")
  };

  return (
    <>
      <h1>Lista de productos</h1>
      <Product onProductoAgg={handleAggProducto} />
      <h1>Carrito</h1>
      <Carrito lista_carrito={cart} onBorrarProducto={handleBorrarProducto} onComprar={handleComprar}/>
    </>
  )
}


export const allProducts = [
  { code: 1, name: "Banana", price: 230, isAvailable: true },
  { code: 2, name: "Burger", price: 3000, isAvailable: false },
  { code: 3, name: "Orange", price: 250, isAvailable: true },
  { code: 4, name: "Bread", price: 1500, isAvailable: false },
  { code: 5, name: "Pizza", price: 8000, isAvailable: true },
  { code: 6, name: "Apple", price: 200, isAvailable: true },
  { code: 7, name: "Sushi", price: 5000, isAvailable: false },
  { code: 8, name: "Chocolate", price: 1800, isAvailable: true },
  { code: 9, name: "Cheese", price: 2200, isAvailable: true },
  { code: 10, name: "Ice Cream", price: 2800, isAvailable: false },
];

export default App