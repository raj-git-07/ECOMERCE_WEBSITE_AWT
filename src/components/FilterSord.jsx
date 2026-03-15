import React from "react";

function FilterSort({products,setProducts}){

const sortByPrice=()=>{

const sorted=[...products].sort((a,b)=>a.price-b.price)

setProducts(sorted)

}

return(

<div>

<button onClick={sortByPrice}>
Sort by Price
</button>

</div>

)

}

export default FilterSort