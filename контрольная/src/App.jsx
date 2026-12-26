import { useState } from 'react';
import products from './data/Products.js';
import Cart from './Components/Cart.jsx';
import Product from './Components/Product.jsx';
import styles from './App.module.css';



const App = () => {
  const [cart, setCart] = useState([]);

  const addToCart = (product) => {
    setCart(prevCart => {
      const existingItem = prevCart.find(item => item.id === product.id);
      if (existingItem) {
        return prevCart.map(item =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      } else {
        return [...prevCart, { ...product, quantity: 1 }];
      }
    });
  };

  const increaseQuantity = (id) => {
    setCart(prevCart =>
      prevCart.map(item =>
        item.id === id ? { ...item, quantity: item.quantity + 1 } : item
      )
    );
  };

  const decreaseQuantity = (id) => {
    setCart(prevCart =>
      prevCart.map(item =>
        item.id === id ? { ...item, quantity: Math.max(0, item.quantity - 1) } : item
      )
    );
  };

  const removeFromCart = (id) => {
    setCart(prevCart => prevCart.filter(item => item.id !== id));
  };

  const clearCart = () => {
    setCart([]);
  };

  return (
    <div className={styles.app}>
      <header className={styles.header}>
        <h1>Магазин</h1>
      </header>

      <main className={styles.main}>
        <section className={styles.products}>
          {products.map(product => (
            <Product key={product.id} product={product} onAdd={addToCart} />
          ))}
        </section>

        <section className={styles.cart}>
          <Cart
            cart={cart}
            onIncrease={increaseQuantity}
            onDecrease={decreaseQuantity}
            onRemove={removeFromCart}
            onClear={clearCart}
          />
        </section>
      </main>
    </div>
  );
};

export default App;
   