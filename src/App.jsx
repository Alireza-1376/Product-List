import "./index.css";
import axios from "axios";
import { useEffect, useState } from "react";

import Products from "./components/Products";
import Cart from "./components/Cart";
import Confirm from "./components/Confirm";

const App = () => {
  const [data, setData] = useState([]);
  const [cart, setCart] = useState([]);
  const [uniqCart, setUniqCart] = useState([]);
  const [totalPrice, setTotalPrice] = useState(0)
  const [numOfItem, setNumOfItem] = useState();

  useEffect(() => {
    axios.get("http://localhost:3000/items").then((res) => {
      setData(res.data)
    })
  }, [])

  useEffect(() => {
    setUniqCart([...new Set(cart)])
    if (cart.length != 0) {
      const totalPrice = cart.reduce((acc, curr) => {
        return acc + curr.price
      }, 0)
      setTotalPrice(totalPrice)
    }
  }, [cart])
  function addToCart(item) {
    setCart((prev) => {
      return [...prev, item]
    })
  }

  function hanldeDeleteOneItem(item) {
    let cartItem = [...cart];
    const filterCart = cart.findIndex((f) => {
      return f.id == item.id;
    })
    cartItem.splice(filterCart, 1)
    setCart(cartItem)
  }

  function handleDeleteCart(item) {
    const filterCart = cart.filter((i) => {
      return i.id != item.id;
    })
    setCart(filterCart)
  }

  return (
    <div className="flex flex-col items-center md:items-start justify-center md:flex-row gap-4 container mx-auto p-4">
      <div className="md:w-2/3 lg:w-3/4">
        <h1 className="text-3xl font-bold mb-6">Desserts</h1>
        <Products
          data={data}
          uniqCart={uniqCart}
          cart={cart}
          addToCart={addToCart}
          hanldeDeleteOneItem={hanldeDeleteOneItem}
        />
      </div>

      <div className="bg-white flex-1 md:w-1/3 lg:w-1/4 rounded-lg shadow-md w-full px-2 py-4 md:sticky md:top-4">
        <h2 className="text-orange-700 font-bold mb-3">Your Cart ({cart.length})</h2>
        <Cart
          cart={cart}
          uniqCart={uniqCart}
          totalPrice={totalPrice}
          handleDeleteCart={handleDeleteCart}
        />
      </div>

      <Confirm
        cart={cart}
        uniqCart={uniqCart}
        totalPrice={totalPrice}
        handleDeleteCart={handleDeleteCart}
      />

    </div>
  );
}

export default App;
