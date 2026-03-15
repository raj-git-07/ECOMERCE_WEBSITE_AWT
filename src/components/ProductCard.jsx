import React, { useContext } from "react"
import { Link } from "react-router-dom"
import { WishlistContext } from "../context/WishlistContext.jsx"

function ProductCard({product,addToCart}){

const { addWishlist } = useContext(WishlistContext)

return(

<div className="product">

<Link to={`/product/${product.id}`} className="product-link">
<img src={product.image} alt={product.name}/>
<h3>{product.name}</h3>
</Link>

<p>₹{product.price}</p>

<p className="rating">⭐{product.rating}</p>

<div className="product-buttons">
<button onClick={()=>addToCart(product)}>
Add to Cart
</button>

<button onClick={()=>addWishlist(product)} className="wishlist-btn">
❤️ Wishlist
</button>
</div>

</div>

)

}

export default ProductCard