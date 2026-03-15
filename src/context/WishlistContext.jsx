import React, { createContext, useState } from "react";

export const WishlistContext = createContext();

export const WishlistProvider = ({ children }) => {

  const [wishlist, setWishlist] = useState([]);

  const addWishlist = (product) => {
    setWishlist([...wishlist, product]);
  };

  return (
    <WishlistContext.Provider value={{ wishlist, addWishlist }}>
      {children}
    </WishlistContext.Provider>
  );
};
