import React from "react"
import {Link} from "react-router-dom"

function Navbar(){

return(
<nav>

<h2>MyStore</h2>

<ul>

<li><Link to="/">Home</Link></li>
<li><Link to="/shop">Shop</Link></li>
<li><Link to="/cart">Cart</Link></li>
<li><Link to="/wishlist">Wishlist</Link></li>
<li><Link to="/login">Login</Link></li>

</ul>

</nav>
)

}

export default Navbar