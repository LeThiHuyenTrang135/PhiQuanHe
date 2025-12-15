import React, { useContext, useState, useEffect } from "react";
import { GlobalState } from "../../../GlobalState";
import axios from "axios";
import { PayPalScriptProvider, PayPalButtons } from "@paypal/react-paypal-js";
import Footer from "../../footer/Footer";
import "./cart.css";

function Cart() {
  const state = useContext(GlobalState);
  const [cart, setCart] = state.userAPI.cart;
  const [token] = state.token;
  const [total, setTotal] = useState(0);

  useEffect(() => {
    const totalPrice = cart.reduce(
      (sum, item) => sum + item.price * item.quantity,
      0
    );
    setTotal(totalPrice);
  }, [cart]);

  const addToCart = async (newCart) => {
    await axios.patch(
      "/user/addcart",
      { cart: newCart },
      { headers: { Authorization: token } }
    );
  };

  const increment = (id) => {
    const newCart = cart.map((item) =>
      item._id === id ? { ...item, quantity: item.quantity + 1 } : item
    );
    setCart(newCart);
    addToCart(newCart);
  };

  const decrement = (id) => {
    const newCart = cart.map((item) =>
      item._id === id
        ? { ...item, quantity: Math.max(1, item.quantity - 1) }
        : item
    );
    setCart(newCart);
    addToCart(newCart);
  };

  const removeProduct = (id) => {
    if (window.confirm("Remove this product?")) {
      const newCart = cart.filter((item) => item._id !== id);
      setCart(newCart);
      addToCart(newCart);
    }
  };

  const VND = new Intl.NumberFormat("vi-VN", {
    style: "currency",
    currency: "VND",
  });

  if (cart.length === 0) {
    return <h2 className="empty-cart">🛒 Cart Empty</h2>;
  }
const tranSuccess = async (details, data) => {
  try {
    await axios.post(
      "/api/payment",
      {
        cart,
        paymentID: data.orderID,
        address: details.purchase_units[0].shipping,
      },
      {
        headers: { Authorization: token },
      }
    );

    setCart([]);
    await addToCart([]);

    alert("🎉 Payment successful!");
  } catch (err) {
    console.error(err);
    alert("❌ Payment failed");
  }
};

  return (
    <>
      <div className="shopping-cart">
        <table className="cart-table">
          <thead>
            <tr>
              <th>Image</th>
              <th>Product</th>
              <th>Price</th>
              <th>Quantity</th>
              <th>Total</th>
              <th></th>
            </tr>
          </thead>

          <tbody>
            {cart.map((item) => (
              <tr key={item._id}>
                <td>
                  <img src={item.images.url} alt={item.title} />
                </td>
                <td>{item.title}</td>
                <td>{VND.format(item.price)}</td>
                <td>
                  <div className="qty-box">
                    <button onClick={() => decrement(item._id)}>-</button>
                    <span>{item.quantity}</span>
                    <button onClick={() => increment(item._id)}>+</button>
                  </div>
                </td>
                <td>{VND.format(item.price * item.quantity)}</td>
                <td>
                  <span
                    className="remove-btn"
                    onClick={() => removeProduct(item._id)}
                  >
                    ✕
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {/* TOTAL + PAYPAL */}
<div className="cart-summary">
  <h3>Total: {VND.format(total)}</h3>

  <div className="paypal-box">
    <PayPalScriptProvider
      options={{
        "client-id": "sb",
        currency: "USD",
      }}
    >
      <PayPalButtons
        style={{
          layout: "vertical",
          color: "gold",
          shape: "rect",
          label: "paypal",
          height: 40,   // 👈 nhỏ lại
        }}
        createOrder={(data, actions) =>
          actions.order.create({
            purchase_units: [
              {
                amount: {
                  value: (total / 24000).toFixed(2),
                },
              },
            ],
          })
        }
        onApprove={(data, actions) =>
          actions.order.capture().then((details) => {
            tranSuccess(details, data);
          })
        }
      />
    </PayPalScriptProvider>
  </div>
</div>

      </div>

      {/* FOOTER */}
      <div className="footer-wrapper">
        <Footer />
      </div>
    </>
  );
}

export default Cart;
