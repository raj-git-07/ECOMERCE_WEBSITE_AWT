import React, { useContext } from "react"
import { CartContext } from "../context/CartContext.jsx"

function Cart(){

const {cart} = useContext(CartContext)

return(

<div className="cart-container">

<h2>Shopping Cart</h2>

{cart.length === 0 ? (
  <p className="cart-empty">Your cart is empty</p>
) : (
  cart.map(item=>(
    <div key={item.id} className="cart-item">
      <img src={item.image} alt={item.name} />
      <div>
        <h4>{item.name}</h4>
        <p>₹{item.price}</p>
      </div>
    </div>
  ))
)}

</div>

)

}

export default Cart