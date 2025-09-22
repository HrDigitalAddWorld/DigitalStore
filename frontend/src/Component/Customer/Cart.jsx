import React, { useState, useEffect } from "react";
import Header from "../common/Header";
import { useParams, useNavigate } from "react-router-dom";

import Footer from "../common/Footer";
import { FaTrash, FaShoppingCart, FaMapMarkerAlt, FaPlus, FaMinus } from "react-icons/fa";

const Cart = () => {
  const [cart, setCart] = useState({
    deliveryAddress: "Harsh Nama, Jaipur, Rajasthan - 302001",
    items: [],
    timestamp: new Date().toISOString(),
  });
    const navigate = useNavigate();
  

  // ✅ Load cart from localStorage
  useEffect(() => {
    const storedItems = JSON.parse(localStorage.getItem("cart")) || [];
    setCart((prev) => ({
      ...prev,
      items: storedItems,
    }));
  }, []);

  // ✅ Save to localStorage
  const updateCartAndStorage = (items) => {
    localStorage.setItem("cart", JSON.stringify(items));
    setCart((prev) => ({
      ...prev,
      items,
    }));
  };

  // ✅ Add Item (Optional if not used here)
  const addItemToCart = (product, price, image, quantity = 1) => {
    const existingIndex = cart.items.findIndex((item) => item.product === product);
    const updatedItems = [...cart.items];

    if (existingIndex !== -1) {
      updatedItems[existingIndex].quantity += quantity;
    } else {
      updatedItems.push({
        product,
        price,
        image,
        quantity,
        addedAt: new Date().toISOString(),
      });
    }

    updateCartAndStorage(updatedItems);
  };

  const removeItemFromCart = (index) => {
    const updatedItems = cart.items.filter((_, i) => i !== index);
    updateCartAndStorage(updatedItems);
  };

  const increaseQuantity = (index) => {
    const updatedItems = [...cart.items];
    updatedItems[index].quantity += 1;
    updateCartAndStorage(updatedItems);
  };

  const decreaseQuantity = (index) => {
    const updatedItems = [...cart.items];
    if (updatedItems[index].quantity > 1) {
      updatedItems[index].quantity -= 1;
    } else {
      updatedItems.splice(index, 1);
    }
    updateCartAndStorage(updatedItems);
  };

  const handlePlaceOrder = () => {
    alert("Order placed successfully!");
   // localStorage.removeItem("cart");

        navigate("/checkout");

    setCart((prev) => ({
      ...prev,
      items: [],
    }));
  };

  return (
    <>
      <Header />

      <div className="container mt-5">
        <h2 className="mb-4">
          <FaShoppingCart /> My Cart
        </h2>

        <div className="alert alert-info d-flex align-items-center">
          <FaMapMarkerAlt className="me-2" />
          <strong>Deliver to:</strong> {cart.deliveryAddress}
        </div>

        <div className="row">
          {/* Cart Items List */}
          <div className="col-md-8">
            {cart.items.length > 0 ? (
              cart.items.map((item, index) => (
                <div key={index} className="card mb-3 shadow-sm p-3">
                  <div className="row g-0">
                    <div className="col-md-3">
                      <img src={item.image} alt={item.product} className="img-fluid rounded" />
                    </div>
                    <div className="col-md-6">
                      <h5>{item.product}</h5>
                      <p className="text-muted">₹{item.price}</p>
                      <div className="d-flex align-items-center">
                        <button
                          className="btn btn-outline-primary btn-sm me-2"
                          onClick={() => decreaseQuantity(index)}
                        >
                          <FaMinus />
                        </button>
                        <span className="fw-bold">{item.quantity}</span>
                        <button
                          className="btn btn-outline-primary btn-sm ms-2"
                          onClick={() => increaseQuantity(index)}
                        >
                          <FaPlus />
                        </button>
                      </div>
                      <p className="text-muted">Added on: {new Date(item.addedAt).toLocaleDateString()}</p>
                    </div>
                    <div className="col-md-3 d-flex align-items-center">
                      <button
                        className="btn btn-danger"
                        onClick={() => removeItemFromCart(index)}
                      >
                        <FaTrash /> Remove
                      </button>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <p className="text-muted">Your cart is empty!</p>
            )}
          </div>

          {/* Price Details */}
          <div className="col-md-4 mb-4">
            <div className="card p-3 shadow-sm">
              <h5>Price Details</h5>
              <hr />
              <p>Total Items: {cart.items.length}</p>
              <p>
                Total Price: ₹
                {cart.items.reduce((total, item) => total + item.price * item.quantity, 0)}
              </p>
              <button className="btn btn-primary w-100" onClick={handlePlaceOrder}>
                Place Order
              </button>
            
            </div>
          </div>
        </div>
      </div>
     
      <Footer />
    
    </>
  
     
     
  );
};

export default Cart;
