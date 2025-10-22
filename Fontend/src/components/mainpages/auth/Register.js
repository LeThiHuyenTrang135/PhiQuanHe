import React, { useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";

function Register() {
    const [user, setUser] = useState({
        name: "",
        email: "",
        password: "",
        address: "",
        phonenumber: "",
    });

    const onChangeInput = (e) => {
        const { name, value } = e.target;
        setUser({ ...user, [name]: value });
    };

    const registerSubmit = async (e) => {
        e.preventDefault();
        try {
            await axios.post("/user/register", { ...user });
            localStorage.setItem("firstLogin", true);
            window.location.href = "/";
        } catch (err) {
            alert(err.response.data.msg);
        }
    };

    return (
        <div className="login-page">
            <form onSubmit={registerSubmit}>
                <h2>Register</h2>
                <h3>Your name</h3>
                <input
                    type="text"
                    name="name"
                    required
                    placeholder="Enter your name"
                    value={user.name}
                    onChange={onChangeInput}
                />
                <h3>Email</h3>
                <input
                    type="email"
                    name="email"
                    required
                    placeholder="Enter your email"
                    value={user.email}
                    onChange={onChangeInput}
                />
                <h3>Password</h3>
                <input
                    type="password"
                    name="password"
                    required
                    autoComplete="on"
                    placeholder="Enter your password"
                    value={user.password}
                    onChange={onChangeInput}
                />
                <h3>Address</h3>
                <input
                    type="text"
                    name="address"
                    required
                    autoComplete="on"
                    placeholder="Enter your address"
                    value={user.address}
                    onChange={onChangeInput}
                />
                <h3>Phone number</h3>
                <input
                    type="text"
                    name="phonenumber"
                    required
                    autoComplete="on"
                    placeholder="Enter your phone number"
                    value={user.phonenumber}
                    onChange={onChangeInput}
                />
                <div className="row">
                    <button type="submit">Register</button>
                    <Link to="/login">Login</Link>
                </div>
            </form>
        </div>
    );
}

export default Register;
