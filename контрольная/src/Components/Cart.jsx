import styles from './Cart.module.css';

function Cart({ cart, onIncrease, onDecrease, onRemove, onClear }) {
  const totalCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const totalPrice = cart.reduce(
    (sum, item) => sum + item.price * item.quantity, 0
  );

  return (
    <div className={styles.cart}>
      <h2>Корзина</h2>

      {cart.length === 0 ? (
        <p>Корзина пуста</p>
      ) : (
        <>
          {cart.map(item => (
            <div className={styles.item} key={item.id}>
              <div>
                <h3>{item.name}</h3>
                <p>{item.price} сом</p>
              </div>

              <button onClick={() => onDecrease(item.id)}>−</button>
              <span>{item.quantity}</span>
              <button onClick={() => onIncrease(item.id)}>+</button>

              <button onClick={() => onRemove(item.id)}>
                Удалить
              </button>
            </div>
          ))}

          <h3>Количество товаров: {totalCount}</h3>
          <h3>Итого: {totalPrice} сом</h3>

          <button onClick={onClear}>Очистить корзину</button>
        </>
      )}
    </div>
  );
}

export default Cart;