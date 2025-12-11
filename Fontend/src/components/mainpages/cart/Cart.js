import React, { useContext, useState, useEffect } from "react";
import { GlobalState } from "../../../GlobalState";
import axios from "axios";
import { PayPalButton } from "react-paypal-button-v2";

function Cart() {
    const state = useContext(GlobalState);
    const [cart, setCart] = state.userAPI.cart;
    const [token] = state.token;
    const [total, setTotal] = useState(0);

    useEffect(() => {
        const getTotal = () => {
            const total = cart.reduce((prev, item) => {
                return prev + item.price * item.quantity;
            }, 0);
            setTotal(total);
        };
        getTotal();
    }, [cart]);

    const addToCart = async (newCart = cart) => {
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
                ? { ...item, quantity: item.quantity > 1 ? item.quantity - 1 : 1 }
                : item
        );
        setCart(newCart);
        addToCart(newCart);
    };

    const removeProduct = (id) => {
        if (window.confirm("Do you want to delete this product?")) {
            const newCart = cart.filter((item) => item._id !== id);
            setCart(newCart);
            addToCart(newCart);
        }
    };

    const tranSuccess = async (details, data) => {
        try {
            console.log("PayPal details:", details);
            console.log("PayPal data:", data);
            console.log("Sending cart to backend:", cart);

            await axios.post(
                "/api/payment",
                {
                    cart,
                    paymentID: data.orderID,
                    address: details.purchase_units[0].shipping,
                },
                { headers: { Authorization: token } }
            );

            setCart([]);
            addToCart([]);
            alert("You have successfully placed an order!");
        } catch (err) {
            console.error("Payment error:", err.response?.data || err.message);
            alert(err.response?.data?.msg || "Payment failed!");
        }
    };

    const VND = new Intl.NumberFormat("vi-VN", {
        style: "currency",
        currency: "VND",
    });

    if (cart.length === 0)
        return (
            <h2
                style={{
                    textAlign: "center",
                    fontSize: "3rem",
                    color: "#033b44",
                    marginTop: "5rem",
                }}
            >
                🛒 Cart Empty
            </h2>
        );

    return (
        <div className="cart-page">
            {cart.map((product) => (
                <div className="detail cart" key={product._id}>
                    <img src={product.images.url} alt="" />

                    <div className="box-detail">
                        <h2>{product.title}</h2>
                        <h3>{VND.format(product.price * product.quantity)}</h3>
                        <p>{product.description}</p>
                        <p>{product.content}</p>

                        <div className="amount">
                            <button onClick={() => decrement(product._id)}>-</button>
                            <span>{product.quantity}</span>
                            <button onClick={() => increment(product._id)}>+</button>
                        </div>

                        <div
                            className="delete"
                            onClick={() => removeProduct(product._id)}
                        >
                            X
                        </div>
                    </div>
                </div>
            ))}

            <div className="total">
                <h3>Total: {VND.format(total)}</h3>

                <PayPalButton
                    amount={(total / 24000).toFixed(2)} 
                    currency="USD"
                    onSuccess={(details, data) => {
                        console.log("PayPal transaction success:", details, data);
                        tranSuccess(details, data);
                    }}
                    onError={(err) => {
                        console.error("PayPal error:", err);
                        alert("PayPal payment failed, please try again.");
                    }}
                    onCancel={(data) => {
                        console.warn("Payment cancelled:", data);
                        alert("Payment was cancelled.");
                    }}
                    options={{
                        clientId:
                            "AQEQXQf8M8sJTXR4x2pd0LZ9DBOZRFvuxtWeMIwvhZ6oWHZQOYFATsPdffdgJGF8xemvb6Ri5bLw7b_2", 
                        currency: "USD",
                    }}
                />
            </div>
        </div>
    );
}

export default Cart;
