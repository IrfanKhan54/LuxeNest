
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { toast } from "react-toastify";
import "./UserLogin.css";

const API = "http://localhost:4000/users";

const UserLogin = () => {
  const navigate = useNavigate();

  const [isRegister, setIsRegister] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const [userData, setUserData] = useState({
    username: "",
    contact: "",
    email: "",
    password: "",
    place: "",
    dob: ""
  });

  const handleChange = (e) => {
    setUserData({
      ...userData,
      [e.target.name]: e.target.value
    });
  };

  // USER REGISTRATION
  const handleRegister = async (e) => {
    e.preventDefault();

    const { username, contact, email, password, place, dob } = userData;

    if (!username || !contact || !email || !password || !place || !dob) {
      toast.error("Please fill all fields");
      return;
    }

    if (!/^\d{10}$/.test(contact)) {
      toast.error("Enter a valid 10-digit contact number");
      return;
    }

    if (password.length < 6) {
      toast.error("Password must contain at least 6 characters");
      return;
    }

    if (new Date(dob) >= new Date()) {
      toast.error("Please enter a valid date of birth");
      return;
    }

    try {
      setLoading(true);

      const response = await axios.get(API);

      const existingUser = response.data.find(
        (user) => user.email.toLowerCase() === email.trim().toLowerCase()
      );

      if (existingUser) {
        toast.error("Email already registered");
        return;
      }

      const newUser = {
        username: username.trim(),
        contact,
        email: email.trim().toLowerCase(),
        password,
        place: place.trim(),
        dob
      };

      await axios.post(API, newUser);

      toast.success("Registration successful! Please login.");

      setUserData({
        username: "",
        contact: "",
        email: email.trim().toLowerCase(),
        password: "",
        place: "",
        dob: ""
      });

      setIsRegister(false);

    } catch (error) {
      toast.error("Registration failed. Check JSON Server.");
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  // USER LOGIN
  const handleLogin = async (e) => {
    e.preventDefault();

    if (!userData.email || !userData.password) {
      toast.error("Please enter email and password");
      return;
    }

    try {
      setLoading(true);

      const response = await axios.get(API);

      const loggedInUser = response.data.find(
        (user) =>
          user.email.toLowerCase() === userData.email.trim().toLowerCase() &&
          user.password === userData.password
      );

      if (!loggedInUser) {
        toast.error("Invalid email or password");
        return;
      }
      localStorage.setItem(
       "loggedInUser",
        JSON.stringify(loggedInUser)
        );

      toast.success("User login successful!");

      // Send logged-in user details to dashboard
      setTimeout(() => {
        navigate("/user", {
          state: { user: loggedInUser }
        });
      }, 800);

    } catch (error) {
      toast.error("Login failed. Check JSON Server.");
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="user-login-container">

      <div className="user-login-card">

        <div className="user-login-left">
          <h1>Welcome to LuxeNest</h1>

          <p>
            Discover your favorite products and enjoy
            a premium shopping experience.
          </p>

          <h3>Luxury Meets Lifestyle</h3>
        </div>

        <div className="user-login-right">

          <h2>{isRegister ? "Create Account" : "User Login"}</h2>

          <p className="user-subtitle">
            {isRegister
              ? "Register to start shopping"
              : "Login to continue shopping"}
          </p>

          <form onSubmit={isRegister ? handleRegister : handleLogin}>

            {isRegister && (
              <>
                <label>Username</label>
                <input
                  type="text"
                  name="username"
                  placeholder="Enter your name"
                  value={userData.username}
                  onChange={handleChange}
                  required
                />

                <label>Contact Number</label>
                <input
                  type="tel"
                  name="contact"
                  placeholder="Enter 10-digit mobile number"
                  value={userData.contact}
                  onChange={handleChange}
                  maxLength={10}
                  required
                />
              </>
            )}

            <label>Email Address</label>
            <input
              type="email"
              name="email"
              placeholder="Enter your email"
              value={userData.email}
              onChange={handleChange}
              required
            />

            <label>Password</label>

            <div className="user-password-box">
              <input
                type={showPassword ? "text" : "password"}
                name="password"
                placeholder="Enter your password"
                value={userData.password}
                onChange={handleChange}
                required
              />

              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? "Hide" : "Show"}
              </button>
            </div>

            {isRegister && (
              <>
                <label>Place</label>
                <input
                  type="text"
                  name="place"
                  placeholder="Enter your city"
                  value={userData.place}
                  onChange={handleChange}
                  required
                />

                <label>Date of Birth</label>
                <input
                  type="date"
                  name="dob"
                  value={userData.dob}
                  onChange={handleChange}
                  max={new Date().toISOString().split("T")[0]}
                  required
                />
              </>
            )}

            <button
              type="submit"
              className="user-login-btn"
              disabled={loading}
            >
              {loading
                ? "Please wait..."
                : isRegister
                  ? "Register"
                  : "Login"}
            </button>

          </form>

          <p className="user-register">
            {isRegister
              ? "Already have an account?"
              : "Don't have an account?"}

            <span onClick={() => {
              setIsRegister(!isRegister);
              setShowPassword(false);
            }}>
              {isRegister ? " Login" : " Register"}
            </span>
          </p>

          <p
            className="user-back-home"
            onClick={() => navigate("/")}
          >
            ← Back to Home
          </p>

        </div>
      </div>
    </div>
  );
};

export default UserLogin;
