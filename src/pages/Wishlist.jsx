import React,{useContext} from "react"
import {WishlistContext} from "../context/WishlistContext.jsx"

function Wishlist(){

const {wishlist}=useContext(WishlistContext)

return(

<div className="cart-container">

<h2>Wishlist</h2>

{wishlist.length === 0 ? (
  <p className="cart-empty">Your wishlist is empty</p>
) : (
  wishlist.map(item=>(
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

export default Wishlist