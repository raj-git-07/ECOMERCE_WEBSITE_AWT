import React from "react"

function Checkout(){

return(

<div className="checkout-container">

<h2>Checkout</h2>

<form className="checkout-form">

<input type="text" placeholder="Enter Address" required/>

<select required>
<option value="">Select Payment Method</option>
<option value="upi">UPI</option>
<option value="credit">Credit Card</option>
<option value="debit">Debit Card</option>
</select>

<button type="submit">
Place Order
</button>

</form>

</div>

)

}

export default Checkout