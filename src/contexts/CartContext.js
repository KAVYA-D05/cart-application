import { createContext, useContext, useState } from "react";
 
//create a box for storing global variables 
const CartContext= createContext();

//provider function to store and share 
export function CartProvider({children})
{
    //global state
    const [cart,setCart]=useState([]);
    
    //function to add product in cart

     function addCart(product){
        setCart((prevCart)=>{
            const alreadyInCart =prevCart.some((item)=>item.id===product.id);
            if(alreadyInCart) return prevCart;

            return [...prevCart,product];
    }
)
}
//remove function to remove item in cart

function removeFromCart(id){
    setCart((prevCart) => prevCart.filter((item)=>item.id!==id));
}
return (
    <CartContext.Provider value={{cart,addCart,removeFromCart}}>
     {children}
    </CartContext.Provider>
);
}
export function useCart(){
    return useContext(CartContext);
}