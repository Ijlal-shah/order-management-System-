import { Navigate } from "react-router-dom";
import {jwtDecode} from "jwt-decode";

const PrivateRoute = ({ children, role }) => {
  const token = localStorage.getItem("authToken");

  if (!token) {
    return <Navigate to="/" />;
  }
  try {
    const decodedToken = jwtDecode(token);
    const userRole = decodedToken.role; // Get role from token

console.log("aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa",userRole)    // Check if the user has the right role

    if (userRole !== userRole ) {
      return <Navigate to="/unauthorized" />;
    }
  } catch (error) {
    console.error("Invalid token:", error);
    return <Navigate to="/" />;
  }

  return children;
};

export default PrivateRoute;
