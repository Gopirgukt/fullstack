import React, { Component } from "react";
import { Link } from "react-router-dom";
import "./index.css"; // Import the CSS for styling

class Login extends Component {
  constructor(props) {
    super(props);
    this.state = {
      formData: {
        username: "",
        password: "",
      },
      message: "",
    };
  }

  handleInputChange = (e) => {
    const { name, value } = e.target;
    this.setState((prevState) => ({
      formData: {
        ...prevState.formData,
        [name]: value,
      },
    }));
  };

  handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch("http://localhost:5000/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(this.state.formData),
      });

      const data = await response.json();
      if (response.status === 200) {
        this.setState({ message: "Login successful!" });
      } else {
        this.setState({ message: "Login failed: " + data.message });
      }
    } catch (err) {
      this.setState({ message: "An error occurred: " + err.message });
    }
  };

  render() {
    const { formData, message } = this.state;

    return (
      <div className="form-container animate">
        <h2 className="login-title">Login</h2>
        <form onSubmit={this.handleSubmit} className="login-form">
          <input
            type="text"
            name="username"
            placeholder="Username"
            value={formData.username}
            onChange={this.handleInputChange}
            required
            className="form-input"
          />
          <input
            type="password"
            name="password"
            placeholder="Password"
            value={formData.password}
            onChange={this.handleInputChange}
            required
            className="form-input"
          />
          <button type="submit" className="login-button">
            Login
          </button>
        </form>
        {message && <p className="message">{message}</p>}
        <p>
          Don't have an account?{" "}
          <Link to="/register" className="register-link">
            Register here
          </Link>
        </p>
      </div>
    );
  }
}

export default Login;
