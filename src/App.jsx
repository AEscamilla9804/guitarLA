import { useEffect, useState } from "react"

import Header from "./components/Header"
import Footer from "./components/Footer"
import Guitar from "./components/Guitar"

import { db } from "./data/db"

const App = () => {
  const initialCart = () => {
    const localStorageCart = localStorage.getItem('cart');
    return localStorageCart ? JSON.parse(localStorageCart) : []
  }

  const [products, setProducts] = useState([]);
  const [cart, setCart] = useState(initialCart);

  const MAX_ITEMS = 5;
  const MIN_ITEMS = 1;

  function addToCart(item) {
    // Verify if element exists
    const itemExists = cart.findIndex(guitar => guitar.id === item.id);
    
    // If exists update quantity
    if (itemExists > -1) {
      if (cart[itemExists].quantity >= MAX_ITEMS) return;

      const updatedCart = [...cart];
      updatedCart[itemExists].quantity++;
      setCart(updatedCart);
      return;
    }

    // Add to cart
    item.quantity = 1;
    setCart([...cart, item]);
  }

  function removeItem(id) {
    setCart(prevCart => prevCart.filter(item => item.id !== id));
  }

  function increaseAmount(id) {
    const updatedCart = cart.map(item => {
      if (item.id === id && item.quantity < MAX_ITEMS) {
        return {
          ...item,
          quantity: item.quantity + 1
        }
      }
      return item;
    });

    setCart(updatedCart);
  }

  function decreaseAmount(id) {
    const updatedCart = cart.map(item => {
      if (item.id === id && item.quantity > MIN_ITEMS) {
        return {
          ...item,
          quantity: item.quantity - 1
        }
      }
      return item;
    })

    setCart(updatedCart);
  }

  function emptyCart() {
    setCart([]);
  }

  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(cart));
  }, [cart])

  useEffect(() => {
    setProducts(db);
  }, [])

  return (
    <>
      <Header 
        cart={cart}
        removeItem={removeItem}
        increaseAmount={increaseAmount}
        decreaseAmount={decreaseAmount}
        emptyCart={emptyCart}
      />

      <main className="container-xl mt-5">
        <h2 className="text-center">Our Collection</h2>

        <div className="row mt-5">
          { products.map(guitar => (
            <Guitar 
              key={guitar.id}
              guitar={guitar}
              setCart={setCart}
              addToCart={addToCart}
            />
          ))}
        </div>
      </main>

      <Footer />
    </>
  )
}

export default App