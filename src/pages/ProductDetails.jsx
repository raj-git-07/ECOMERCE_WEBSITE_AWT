import React from "react"
import { useParams } from "react-router-dom"
import { useContext } from "react"
import { CartContext } from "../context/CartContext.jsx"
import products from "../data/Products"

function ProductDetails(){

const {id} = useParams()
const { addToCart } = useContext(CartContext)

const product = products.find(p => p.id === parseInt(id))

if (!product) {
  return <div>Product not found</div>
}

return(

<div className="product-details">

<h2>{product.name}</h2>

<img src={product.image} alt={product.name}/>

<p>{product.description}</p>

<p>Price: ₹{product.price}</p>

<p className="rating">Rating: ⭐{product.rating}</p>

<button onClick={() => addToCart(product)}>Add to Cart</button>

</div>

)

}

export default ProductDetails