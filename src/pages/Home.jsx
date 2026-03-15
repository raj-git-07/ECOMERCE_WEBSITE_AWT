import React from "react";
import products from "../data/Products";
import ProductCard from "../components/ProductCard.jsx";
import { useContext } from "react";
import { CartContext } from "../context/CartContext.jsx";

function Home() {

const { addToCart } = useContext(CartContext);

return (

<div>

<h1>Featured Products</h1>

<div className="grid">

{products.map(product => (
<ProductCard
key={product.id}
product={product}
addToCart={addToCart}
/>
))}

</div>

</div>

)

}

export default Home;