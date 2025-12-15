import React, { useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import Snowfall from "react-snowfall";

function Login() {
    const [user, setUser] = useState({
        email: "",
        password: "",
    });

    const onChangeInput = (e) => {
        const { name, value } = e.target;
        setUser({ ...user, [name]: value });
    };

    const loginSubmit = async (e) => {
        e.preventDefault();
        try {
            await axios.post("/user/login", { ...user });

            localStorage.setItem("firstLogin", true);

            window.location.href = "/";
        } catch (err) {
            alert(err.response.data.msg);
        }
    };

    return (
        <div className="login-page">
                  <Snowfall
        snowflakeCount={150}
        color="white"
        radius={[0.5, 3]}
      />
            <form onSubmit={loginSubmit}>
                <h2>Login</h2>
                <h3>Email</h3>
                <input
                    type="email"
                    name="email"
                    required
                    placeholder="Enter your Email"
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
                <div className="row">
                    <button type="submit">Login</button>
                    <Link to="/register">Register</Link>
                </div>
            </form>
        </div>
    );
}

export default Login;
