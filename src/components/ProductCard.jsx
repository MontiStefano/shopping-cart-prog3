import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';

const ProductCard = ({codigo_producto, nombre_producto, precio_producto, producto_disponible, onProductoAgg}) => {

    return (
    <Card style={{ width: '18rem' }}>
      <Card.Body>
        <Card.Title>{nombre_producto}</Card.Title>
        <Card.Text>
          {precio_producto}
        </Card.Text>
        <Button variant="primary" disabled={!producto_disponible} onClick={() => onProductoAgg(codigo_producto)}>Agregar al carrito</Button>
      </Card.Body>
    </Card>
  );

} 

export default ProductCard