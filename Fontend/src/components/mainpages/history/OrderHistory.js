import React, { useContext, useEffect } from "react";
import { GlobalState } from "../../../GlobalState";
import { Link } from "react-router-dom";
import axios from "axios";
import Footer from "../../footer/Footer";

function OrderHistory() {
  const state = useContext(GlobalState);
  const [history, setHistory] = state.userAPI.history;
  const [isAdmin] = state.userAPI.isAdmin;
  const [token] = state.token;

  useEffect(() => {
    if (token) {
      const getHistory = async () => {
        const res = isAdmin
          ? await axios.get("/api/payment", {
              headers: { Authorization: token },
            })
          : await axios.get("/user/history", {
              headers: { Authorization: token },
            });

        setHistory(res.data);
      };

      getHistory();
    }
  }, [token, isAdmin, setHistory]);

  return (
    <div className="history-page">
      <h2>History</h2>
      <h4>You have {history.length} ordered</h4>

      <table>
        <thead>
          <tr>
            {isAdmin && <th>Customer Name</th>}
            <th>Payment ID</th>
            <th>Date of Purchased</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {history.map((item) => (
            <tr key={item._id}>
              {isAdmin && <td>{item.name}</td>}
              <td>{item.user_id}</td>
              <td>{new Date(item.createdAt).toLocaleDateString()}</td>
              <td>
                <Link to={`/history/${item._id}`}>View</Link>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <div className="footer-wrapper">
        <Footer />
      </div>
    </div>
  );
}

export default OrderHistory;
