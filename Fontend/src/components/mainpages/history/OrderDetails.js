import React, { useState, useEffect, useContext } from "react";
import { useParams } from "react-router-dom";
import { GlobalState } from "../../../GlobalState";
import Footer from "../../footer/Footer";

function OrderDetails() {
  const state = useContext(GlobalState);
  const [history] = state.userAPI.history;
  const [orderDetails, setOrderDetails] = useState(null);

  const params = useParams();

  useEffect(() => {
    if (params.id && history.length > 0) {
      const foundOrder = history.find(
        (item) => item._id === params.id
      );
      setOrderDetails(foundOrder || null);
    }
  }, [params.id, history]);

  if (!orderDetails) return null;

  // ✅ FORMAT ADDRESS SAU KHI ĐÃ CÓ orderDetails
  const fullAddress = orderDetails.address?.address
    ? `${orderDetails.address.address.address_line_1}, 
       ${orderDetails.address.address.admin_area_2}, 
       ${orderDetails.address.address.admin_area_1}, 
       ${orderDetails.address.address.country_code}`
    : "N/A";

  const VND = new Intl.NumberFormat("vi-VN", {
    style: "currency",
    currency: "VND",
  });

  return (
    <div className="history-page" style={{ marginTop: "80px" }}>
      {/* ===== CUSTOMER INFO ===== */}
      <table className="order-info">
        <thead>
          <tr>
            <th>Customer Name</th>
            <th>Email</th>
            <th>Address</th>
            <th>Order Date</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>{orderDetails.name}</td>
            <td>{orderDetails.email}</td>
            <td>{fullAddress}</td>
            <td>
              {new Date(orderDetails.createdAt).toLocaleDateString("vi-VN")}
            </td>
          </tr>
        </tbody>
      </table>

      {/* ===== PRODUCT LIST ===== */}
      <table className="order-products" style={{ margin: "50px 0" }}>
        <thead>
          <tr>
            <th>Image</th>
            <th>Product</th>
            <th>Quantity</th>
            <th>Total Price</th>
          </tr>
        </thead>
        <tbody>
          {orderDetails.cart.map((item) => (
            <tr key={item._id}>
              <td>
                <img
                  src={item.images.url}
                  alt={item.title}
                  style={{ width: "80px" }}
                />
              </td>
              <td>{item.title}</td>
              <td>{item.quantity}</td>
              <td>{VND.format(item.price * item.quantity)}</td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* ===== FOOTER ===== */}
      <div style={{ marginTop: "80px" }}>
        <Footer />
      </div>
    </div>
  );
}

export default OrderDetails;
