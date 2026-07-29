import { createContext, useState , useEffect} from "react";

export const CartContext = createContext();

export function CartProvider({ children }) {
  const [cart, setCart] = useState(() =>{

    const savedCart= localStorage.getItem("cart");
    return savedCart ? JSON.parse(savedCart) : [];


  });
  useEffect(()=>{
    localStorage.setItem("cart",JSON.stringify(cart));
  },[cart]);

  const clearCart = () => {
    console.log("Cart Cleared")
    setCart([]);
  };



  function addToCart(food) {
    const existingItem = cart.find((item) => item.id === food.id);

    if (existingItem) {
      setCart(
        cart.map((item) =>
          item.id === food.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        )
      );
    } else {
      setCart([
        ...cart,
        {
          ...food,
          quantity: 1,
        },
      ]);
    }
  }

  // Decrease quantity or remove item
  function decreaseQuantity(id) {

    const existingItem = cart.find((item) => item.id === id);

    if (!existingItem) return;

    if (existingItem.quantity === 1) {
      setCart(cart.filter((item) => item.id !== id));
    } else {
      setCart(
        cart.map((item) =>
          item.id === id
            ? { ...item, quantity: item.quantity - 1 }
            : item
        )
      );
    }
  }
  function removeFromCart(id){
    setCart(cart.filter((item)=>item.id!==id));
  }

  return (
    <CartContext.Provider
      value={{
        cart,
        addToCart,
        decreaseQuantity,
        removeFromCart,
        clearCart
      }}
    >
      {children}
    </CartContext.Provider>
  );
}