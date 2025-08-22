import { useEffect, useState } from "react"

import Header from "./components/Header"
import Footer from "./components/Footer"
import Guitar from "./components/Guitar"

import { db } from "./data/db"

const App = () => {
  const [products, setProducts] = useState([]);
  const [cart, setCart] = useState([]);

  function addToCart(item) {
    // Verify if element exists
    const itemExists = cart.findIndex(guitar => guitar.id === item.id);
    
    // If exists update quantity
    if (itemExists > -1) {
      const updatedCart = [...cart];
      updatedCart[itemExists].quantity++;
      setCart(updatedCart);
      return;
    }

    // Add to cart
    item.quantity = 1;
    setCart([...cart, item]);
  }

  useEffect(() => {
    setProducts(db);
  }, [])

  return (
    <>
      <Header />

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