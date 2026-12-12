


// import { useNavigate } from "react-router-dom";
// import { toast } from "react-toastify";

// const AdminLogin = () => {
//   let navigate = useNavigate();

//   let errBorder = `border: solid 2px red; color: red; background: #f8d7da;`
//   let successBorder = `border: solid 2px green; color: green; background: hsl(134, 97%, 51%);`

//   let handleSubmit = (e) => {
//     e.preventDefault();
//     let {email,password} = formData;

//     let credentials = {
//       adminEmail: "admin@gmail.com",
//       adminPswd: "admin123"
//     }
//     let {adminEmail,adminPswd} = credentials;
//     if(email === adminEmail){
//       e.target[0].style.cssText = successBorder;
//       if(password === adminPswd){
//         e.target[1].style.cssText = successBorder;
//       toast.success("Login Successful");
//       navigate("/Home");  
//     }else{
//       // console.error("Invalid Password");
//       e.target[1].style.cssText = errBorder;
//       toast.error("Invalid Password");
//     }
//     } else{
//       // console.error("Invalid Email");
//       e.target[0].style.cssText = errBorder;
//       toast.error("Invalid Email");
//     }
//   };
//   let [formData, setFormData] = useState({email:"",password:""});
//   let handleInput = (e) => {
//     let key = e.target.name;
//     let value = e.target.value;
//     setFormData({
//       ...formData, 
//       [key]: value
//     });
//   }

//   return (
//     <div className="login">
//       <h2>Admin Portal</h2>
//       <form onSubmit={handleSubmit}>
//         <input 
//         type="email" 
//         placeholder=" Enter Admin Email" 
//         onChange={handleInput}
//         name="email"
//          />
//         <input 
//         type="password"
//         placeholder="Enter Admin Password"
//         onChange={handleInput}
//         name="password"
//          />
//         <button type="submit" className="login-btn">Login</button>
//       </form>
//     </div>
//   );
// };

// export default AdminLogin;





import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import './AdminLogin.css';

const AdminLogin = () => {

  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });

  const [errors, setErrors] = useState({
    email: false,
    password: false
  });

  const [success, setSuccess] = useState(false);

  // Handle Input Changes
  const handleInput = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));

    setErrors((prev) => ({
      ...prev,
      [name]: false
    }));

    setSuccess(false);
  };

  // Handle Login
  const handleSubmit = (e) => {
    e.preventDefault();

    const { email, password } = formData;

    const credentials = {
      adminEmail: 'admin@gmail.com',
      adminPswd: 'admin123'
    };

    if (email !== credentials.adminEmail) {
      setErrors({
        email: true,
        password: false
      });

      toast.error('Invalid Admin Email!');
      return;
    }

    if (password !== credentials.adminPswd) {
      setErrors({
        email: false,
        password: true
      });

      toast.error('Invalid Admin Password!');
      return;
    }

    setErrors({
      email: false,
      password: false
    });

    setSuccess(true);

    toast.success('Admin Login Successful!');

    setTimeout(() => {
      navigate('/admin');
    }, 700);
  };

  return (
    <div className="admin-login-page">

      <div className="admin-login-card">

        <h1>
          Luxe<span>Nest</span>
        </h1>

        <div className="login-icon">👑</div>

        <h2>Admin Login</h2>

        <p>Welcome back, Administrator!</p>

        <form onSubmit={handleSubmit}>

          {/* Email Input */}
          <input
            type="email"
            name="email"
            placeholder="Enter Admin Email"
            value={formData.email}
            onChange={handleInput}
            className={
              errors.email ? 'input-error' :
              success ? 'input-success' : ''
            }
            required
          />

          {/* Password Input */}
          <input
            type="password"
            name="password"
            placeholder="Enter Admin Password"
            value={formData.password}
            onChange={handleInput}
            className={
              errors.password ? 'input-error' :
              success ? 'input-success' : ''
            }
            required
          />

          <button type="submit">
            Login as Admin →
          </button>

        </form>

        <button
          type="button"
          className="back-btn"
          onClick={() => navigate('/')}
        >
          ← Back to Home
        </button>

      </div>

    </div>
  );
};

export default AdminLogin;
