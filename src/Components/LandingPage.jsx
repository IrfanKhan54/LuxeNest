
import { useNavigate } from 'react-router-dom';
import { useState } from 'react';
import './LandingPage.css';

const LandingPage = () => {

  const [bool, setBool] = useState(true);
  const navigate = useNavigate();

  const handleLogin = () => {
    if (bool) {
      navigate('/admin-login');
    } else {
      navigate('/user-login');
    }
  };

  return (
    <div className="landing-page">

      <div className="login-wrapper">

        <div className="btnbox">

          <button
            className={bool ? 'active' : ''}
            onClick={() => setBool(true)}
          >
            👑 Admin Login
          </button>

          <button
            className={!bool ? 'active' : ''}
            onClick={() => setBool(false)}
          >
            👤 User Login
          </button>

        </div>

        <div className="container">

          <div className="welcome-box">

            <h1>
              Luxe<span>Nest</span>
            </h1>

            <p className="tagline">
              Dream • Shop • Enjoy
            </p>

            <div className="welcome-text">
              <h2>Welcome Back!</h2>
              <p>Login to continue your journey</p>
            </div>

            <div className="shopping-icon">
              🛍️
            </div>

          </div>

          <div className="formbox">

            <h1>Welcome to <span>LuxeNest</span></h1>

            <p>
              {bool
                ? 'Continue as an Administrator'
                : 'Continue as a Customer'}
            </p>

            <button
              className="continue-btn"
              onClick={handleLogin}
            >
              {bool ? 'Admin Login →' : 'User Login →'}
            </button>

          </div>

        </div>

        <p className="footer-text">
          Secure • Fast • Reliable
        </p>

      </div>

    </div>
  );
};

export default LandingPage;
