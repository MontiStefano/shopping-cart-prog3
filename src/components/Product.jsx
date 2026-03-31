import { allProducts } from "../App";
import ProductCard from "./ProductCard";

const Product = ({onProductoAgg}) => {
return(
    <div className="d-flex flex-wrap">
        {allProducts.map((product, index) => 
        <ProductCard 
        key = {index}
        codigo_producto = {product.code}
        nombre_producto = {product.name}
        precio_producto = {product.price}
        producto_disponible = {product.isAvailable}
        onProductoAgg = {onProductoAgg}/>
        )}
    </div>
)
    

}

export default Product