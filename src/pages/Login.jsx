import { useState } from "react";
import { FaUser, FaLock, FaEnvelope, FaPhone, FaFacebook, FaTwitter, FaGoogle, FaLinkedin } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { jwtDecode } from "jwt-decode";

const Login = () => {
  const [formData, setFormData] = useState({
    userName: "",
    email: "",
    phoneNumber: "",
    password: "",
    confirmPassword: "",
    role: "Customer", // Default role
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [isSignUp, setIsSignUp] = useState(false);
  const navigate = useNavigate();
  const base_URL = "https://localhost:7253/api/";

  // Handle form input changes
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Handle login & signup
  const handleAuth = async () => {
    setLoading(true);
    setError(null);

    // Validate password match for signup
    if (isSignUp && formData.password !== formData.confirmPassword) {
      setError("Passwords do not match!");
      setLoading(false);
      return;
    }

    try {
      const endpoint = isSignUp ? "Auth/register" : "Auth/login";
      const payload = isSignUp
        ? { userName: formData.userName, Name: formData.Name,email: formData.email, phoneNumber: formData.phoneNumber, password: formData.password, role: formData.role }
        : { email: formData.email, password: formData.password };

      const response = await axios.post(`${base_URL}${endpoint}`, payload);
console.log("responceeeeeeeeeeee",response)
      if (response.status === 200 || response.status === 201) {
        console.log("ddddddddddddddddddd",response)
        const { token } = response.data;

        localStorage.setItem("authToken", token);
        // localStorage.setItem("Email",)

        if (!isSignUp) {
          const decodedToken = jwtDecode(token);
          const userRole = decodedToken.role;
        console.log("userrole",userRole)
        localStorage.setItem('userRole',userRole)

          // Redirect based on role
          if (userRole === "Admin") {
            navigate("/dashboard");
          } else if (userRole === "Customer") {
            navigate("/order");
          } else if (userRole === "User") {
            navigate("/userdashboard");
          } else {
            navigate("/customer-dashboard"); // default redirect
          }
        } else {
          alert("Registration successful! Please login.");
          setIsSignUp(false);
        }
        
      }
    } catch (err) {
      setError("Invalid credentials or server error.");
    } finally {
      setLoading(false);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      handleAuth();
    }
  };

  return (
    <div className="flex h-screen items-center justify-center bg-cover bg-center bg-no-repeat" style={{ backgroundImage: "url('/Background 11.png')" }}>
      <div className="w-3/4 bg-white shadow-lg flex rounded-lg overflow-hidden">
        
        {/* Left Section */}
        <div className="w-1/2 flex flex-col items-center justify-center bg-gradient-to-r bg-teal-600 to-blue-700 text-white p-8">
          <h2 className="text-3xl font-bold mb-4">Welcome Back!</h2>
          <p className="text-center mb-6">
            {isSignUp ? "Create an account to manage your orders." : "Login to continue managing your orders."}
          </p>
        </div>

        {/* Right Section */}
        <div className="w-1/2 p-12 flex flex-col justify-center">
          <h2 className="text-3xl font-bold text-center mb-6">{isSignUp ? "Sign Up" : "Login"}</h2>

          {error && <p className="text-red-500 text-center">{error}</p>}

          <div className="space-y-4">
            {isSignUp && (
              <>
                <div className="flex items-center bg-gray-100 p-3 rounded-lg">
                  <FaUser className="text-gray-400 mr-3" />
                  <input type="text" name="userName" placeholder="Full Name" className="bg-transparent outline-none w-full text-gray-700" value={formData.userName} onChange={handleChange} />
                </div>
                <div className="flex items-center bg-gray-100 p-3 rounded-lg">
                  <FaUser className="text-gray-400 mr-3" />
                  <input type="text" name="Name" placeholder="Full Name" className="bg-transparent outline-none w-full text-gray-700" value={formData.name} onChange={handleChange} />
                </div>
                <div className="flex items-center bg-gray-100 p-3 rounded-lg">
                  <FaPhone className="text-gray-400 mr-3" />
                  <input type="text" name="phoneNumber" placeholder="Phone Number" className="bg-transparent outline-none w-full text-gray-700" value={formData.phoneNumber} onChange={handleChange} />
                </div>
                <div className="flex items-center bg-gray-100 p-3 rounded-lg">
                  <FaUser className="text-gray-400 mr-3" />
                  <select name="role" className="bg-transparent outline-none w-full text-gray-700" value={formData.role} onChange={handleChange}>
                    <option value="Customer">Customer</option>
                    <option value="Admin">Admin</option>
                  </select>
                </div>
              </>
            )}

            <div className="flex items-center bg-gray-100 p-3 rounded-lg">
              <FaEnvelope className="text-gray-400 mr-3" />
              <input type="email" name="email" placeholder="Email" className="bg-transparent outline-none w-full text-gray-700" value={formData.email} onChange={handleChange} />
            </div>

            <div className="flex items-center bg-gray-100 p-3 rounded-lg">
              <FaLock className="text-gray-400 mr-3" />
              <input type="password" name="password" placeholder="Password" className="bg-transparent outline-none w-full text-gray-700" value={formData.password} onChange={handleChange} onKeyDown={handleKeyDown} />
            </div>

            {isSignUp && (
              <div className="flex items-center bg-gray-100 p-3 rounded-lg">
                <FaLock className="text-gray-400 mr-3" />
                <input type="password" name="confirmPassword" placeholder="Confirm Password" className="bg-transparent outline-none w-full text-gray-700" value={formData.confirmPassword} onChange={handleChange} />
              </div>
            )}

            <button className="w-full bg-teal-600 text-white py-3 rounded-lg hover:bg-teal-700 transition-all" onClick={handleAuth} disabled={loading}>
              {loading ? (isSignUp ? "Signing Up..." : "Logging in...") : isSignUp ? "SIGN UP" : "LOGIN"}
            </button>
          </div>

          <p className="text-center mt-6 text-gray-600">
            {isSignUp ? "Already have an account?" : "Don't have an account?"}{" "}
            <button className="text-blue-600 hover:text-blue-700" onClick={() => setIsSignUp(!isSignUp)}>
              {isSignUp ? "Login" : "Sign Up"}
            </button>
          </p>

          <p className="text-center mt-6 text-gray-600">Or sign in with</p>
          <div className="flex justify-center mt-4 space-x-4">
            <FaFacebook className="text-gray-600 text-xl hover:text-blue-600 cursor-pointer" />
            <FaTwitter className="text-gray-600 text-xl hover:text-blue-400 cursor-pointer" />
            <FaGoogle className="text-gray-600 text-xl hover:text-red-500 cursor-pointer" />
            <FaLinkedin className="text-gray-600 text-xl hover:text-blue-500 cursor-pointer" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
