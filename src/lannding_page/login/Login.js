// import React, { useState } from "react";
// import axios from "axios";
// import { useNavigate } from "react-router-dom";

// function Login() {
//   const navigate = useNavigate();
//   const [formData, setFormData] = useState({
//     email: "",
//     password: ""
//   });
//   const [loading, setLoading] = useState(false);
//   const [message, setMessage] = useState("");

//   const handleChange = (e) => {
//     setFormData({ ...formData, [e.target.name]: e.target.value });
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setLoading(true);
//     setMessage("");

//     try {
//       const res = await axios.post("https://spacespark-backend.onrender.com/login", formData);
      
//       // Save user and token in localStorage
//       localStorage.setItem("currentUser", JSON.stringify(res.data.user));
//       localStorage.setItem("token", res.data.token);

//       // Redirect to Space Spark Dashboard
//       window.location.href = "https://space-spark-dashboard.vercel.app/";
//     } catch (err) {
//       console.error("Login error:", err.response?.data || err.message);
//       setMessage(err.response?.data?.message || "Login failed. Try again.");
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div 
//       className="container-fluid d-flex justify-content-center align-items-center" 
//       style={{ 
//         minHeight: "100vh", 
//         paddingTop: "80px", // Account for fixed navbar
//         paddingBottom: "20px",
//         backgroundColor: "#f8f9fa"
//       }}
//     >
//       <div className="row w-100 justify-content-center">
//         <div className="col-12 col-sm-8 col-md-6 col-lg-4">
//           <div className="card shadow-lg border-0">
//             <div className="card-body p-4 p-md-5">
//               <div className="text-center mb-4">
//                 <h3 className="fw-bold text-primary mb-2">Welcome Back</h3>
//                 <p className="text-muted">Sign in to your account</p>
//               </div>
              
//               {message && (
//                 <div className="alert alert-danger alert-dismissible fade show" role="alert">
//                   <i className="bi bi-exclamation-triangle-fill me-2"></i>
//                   {message}
//                   <button 
//                     type="button" 
//                     className="btn-close" 
//                     onClick={() => setMessage("")}
//                     aria-label="Close"
//                   ></button>
//                 </div>
//               )}
              
//               <form onSubmit={handleSubmit}>
//                 <div className="mb-3">
//                   <label className="form-label fw-medium">
//                     <i className="bi bi-envelope me-2"></i>
//                     Email Address
//                   </label>
//                   <input
//                     type="email"
//                     name="email"
//                     className="form-control form-control-lg"
//                     placeholder="Enter your email"
//                     value={formData.email}
//                     onChange={handleChange}
//                     required
//                     disabled={loading}
//                   />
//                 </div>

//                 <div className="mb-4">
//                   <label className="form-label fw-medium">
//                     <i className="bi bi-lock me-2"></i>
//                     Password
//                   </label>
//                   <input
//                     type="password"
//                     name="password"
//                     className="form-control form-control-lg"
//                     placeholder="Enter your password"
//                     value={formData.password}
//                     onChange={handleChange}
//                     required
//                     disabled={loading}
//                   />
//                 </div>

//                 <button 
//                   type="submit" 
//                   className="btn btn-primary btn-lg w-100 mb-3" 
//                   disabled={loading}
//                 >
//                   {loading ? (
//                     <>
//                       <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
//                       Signing in...
//                     </>
//                   ) : (
//                     <>
//                       <i className="bi bi-box-arrow-in-right me-2"></i>
//                       Sign In
//                     </>
//                   )}
//                 </button>
//               </form>
              
//               <hr className="my-4" />
              
//               <div className="text-center">
//                 <p className="mb-2 text-muted">Don't have an account?</p>
//                 <a 
//                   href="/signup" 
//                   className="btn btn-outline-primary"
//                   style={{ textDecoration: 'none' }}
//                 >
//                   <i className="bi bi-person-plus me-2"></i>
//                   Create Account
//                 </a>
//               </div>
              
//               <div className="text-center mt-3">
//                 <a 
//                   href="/forgot-password" 
//                   className="text-muted text-decoration-none small"
//                 >
//                   Forgot your password?
//                 </a>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }

// export default Login;

import React, { useState } from "react";
import axios from "axios";

function Login() {
  const [formData, setFormData] = useState({
    email: "",
    password: ""
  });
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [successMsg, setSuccessMsg] = useState("");

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setErrorMsg("");
    setSuccessMsg("");

    try {
      const res = await axios.post(
        "https://spacespark-backend.onrender.com/login",
        formData
      );

      // Save user and token in localStorage
      localStorage.setItem("currentUser", JSON.stringify(res.data.user));
      localStorage.setItem("token", res.data.token);

      // Show success message
      setSuccessMsg("Login successful! Redirecting to Dashboard...");

      // Redirect after short delay
      setTimeout(() => {
        window.location.href = "https://space-spark-dashboard.vercel.app/";
      }, 1500);
    } catch (err) {
      console.error("Login error:", err.response?.data || err.message);
      setErrorMsg(err.response?.data?.message || "Login failed. Try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div 
      className="container-fluid d-flex justify-content-center align-items-center" 
      style={{ minHeight: "100vh", paddingTop: "80px", paddingBottom: "20px", backgroundColor: "#f8f9fa" }}
    >
      <div className="row w-100 justify-content-center">
        <div className="col-12 col-sm-8 col-md-6 col-lg-4">
          <div className="card shadow-lg border-0">
            <div className="card-body p-4 p-md-5">
              <div className="text-center mb-4">
                <h3 className="fw-bold text-primary mb-2">Welcome Back</h3>
                <p className="text-muted">Sign in to your account</p>
              </div>
              
              {errorMsg && (
                <div className="alert alert-danger alert-dismissible fade show" role="alert">
                  {errorMsg}
                  <button type="button" className="btn-close" onClick={() => setErrorMsg("")} aria-label="Close"></button>
                </div>
              )}

              {successMsg && (
                <div className="alert alert-success alert-dismissible fade show" role="alert">
                  {successMsg}
                  <button type="button" className="btn-close" onClick={() => setSuccessMsg("")} aria-label="Close"></button>
                </div>
              )}

              <form onSubmit={handleSubmit}>
                <div className="mb-3">
                  <label className="form-label fw-medium">Email Address</label>
                  <input
                    type="email"
                    name="email"
                    className="form-control form-control-lg"
                    placeholder="Enter your email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    disabled={loading}
                  />
                </div>

                <div className="mb-4">
                  <label className="form-label fw-medium">Password</label>
                  <input
                    type="password"
                    name="password"
                    className="form-control form-control-lg"
                    placeholder="Enter your password"
                    value={formData.password}
                    onChange={handleChange}
                    required
                    disabled={loading}
                  />
                </div>

                <button type="submit" className="btn btn-primary btn-lg w-100 mb-3" disabled={loading}>
                  {loading ? "Signing in..." : "Sign In"}
                </button>
              </form>

              <hr className="my-4" />

              <div className="text-center">
                <p className="mb-2 text-muted">Don't have an account?</p>
                <a href="/signup" className="btn btn-outline-primary">Create Account</a>
              </div>

              <div className="text-center mt-3">
                <a href="/forgot-password" className="text-muted text-decoration-none small">
                  Forgot your password?
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Login;
