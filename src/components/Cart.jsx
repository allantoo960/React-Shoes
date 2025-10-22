import React from 'react';

function Cart({ cart }) {
  const totalItems = cart.length;
  return (
    <div className="cart-page">
      <h2>Your Shopping Cart 🛍️</h2>
      <p>You have {totalItems} items ready for checkout.</p>
      {/* You would map over the 'cart' prop here to display items */}
    </div>
  );
}

export default Cart;