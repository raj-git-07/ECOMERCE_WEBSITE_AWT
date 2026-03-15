import React, { useState, useContext } from "react";
import products from "../data/Products";
import ProductCard from "../components/ProductCard.jsx";
import SearchBar from "../components/SearchBar.jsx";
import { CartContext } from "../context/CartContext.jsx";

function Shop(){

const [search,setSearch]=useState("")
const { addToCart } = useContext(CartContext)

const filteredProducts = products.filter(product =>
product.name.toLowerCase().includes(search.toLowerCase())
)

return(

<div>

<h1>Shop Products</h1>

<SearchBar setSearch={setSearch} />

<div className="grid">

{filteredProducts.map(product=>(
<ProductCard key={product.id} product={product} addToCart={addToCart}/>
))}

</div>

</div>

)

}

export default Shop