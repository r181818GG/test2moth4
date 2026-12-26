

import styles from './Card.module.css';

function Product({ product, onAdd }) {
  return (
    <div className={styles.card}>
      <img src={product.image} alt={product.name} />
      <h3>{product.name}</h3>
      <p>{product.price} сом</p>
      <button onClick={() => onAdd(product)}>
        В корзину
      </button>
    </div>
  );
}

export default Product;
