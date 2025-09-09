import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "material-icons/iconfont/material-icons.css";
import { jwtDecode } from "jwt-decode";
// import { Outlet } from "react-router-dom"; // Import Outlet

const Layout = ({ children }) => {
  const [openSidebar, setOpenSidebar] = useState(false);
  const navigate = useNavigate(); // Initialize navigation

  // const toggleSidebar = () => {
  //   setOpenSidebar(!openSidebar);
  // };

let role = "";
const token = localStorage.getItem("authToken");

if (token) {
  try {
    const decoded = jwtDecode(token);
    role = decoded.role; // "Admin", "Customer", etc.
  } catch (err) {
    console.error("Invalid token", err);
  }
}

  
  const handleLogout = () => {
    localStorage.removeItem("authToken"); // Remove token from storage
    navigate("/"); // Redirect to login page
  };

  return (
    <div className="flex h-screen">
      {/* Sidebar */}
      <div
        className={`${
          openSidebar ? "block" : "hidden"
        } md:block w-64 bg-teal-600 text-white p-4 fixed top-0 left-0 h-full`}
      >
        <div className="mb-6">
          <h1 className="text-4xl font-bold">Busha</h1>
        </div>
        <ul>
        <li className="mb-4">
    <Link to="/order" className="flex items-center text-white font-bold hover:bg-teal-500 p-2 rounded">
      <span className="material-icons mr-2">shopping_cart</span>
      Orders
    </Link>
  </li>
  <li className="mb-4">
            <Link
              to="/product"
              className="flex items-center text-white font-bold hover:bg-teal-500 p-2 rounded"
            >
              <span className="material-icons mr-2">shopping_cart</span>
              Products
            </Link>
          </li>
          {role === "Admin" && (
            <>
          <li className="mb-4">
            <Link
              to="/dashboard"
              className="flex items-center text-white font-bold hover:bg-teal-500 p-2 rounded"
            >
              <span className="material-icons mr-2">dashboard</span>
              Dashboard
            </Link>
          </li>
          {/* <li className="mb-4">
            <Link
              to="/orders"
              className="flex items-center text-white font-bold hover:bg-teal-500 p-2 rounded"
            >
              <span className="material-icons mr-2">shopping_cart</span>
              Orders
            </Link>
          </li> */}
          {/* <li className="mb-4">
            <Link
              to="/product"
              className="flex items-center text-white font-bold hover:bg-teal-500 p-2 rounded"
            >
              <span className="material-icons mr-2">shopping_cart</span>
              Products
            </Link>
          </li> */}
          <li className="mb-4">
            <Link
              to="/inventory"
              className="flex items-center text-white font-bold hover:bg-teal-500 p-2 rounded"
            >
              <span className="material-icons mr-2">shopping_cart</span>
              Inventory
            </Link>
          </li>
          <li className="mb-4">
            <Link
              to="/settings"
              className="flex items-center text-white font-bold hover:bg-teal-500 p-2 rounded"
            >
              <span className="material-icons mr-2">settings</span>
              Settings
            </Link>
          </li>
          </>
          )}
          <li className="mb-4">
            <button
              onClick={handleLogout}
              className="flex w-full items-center text-white font-bold hover:bg-red-500 p-2 rounded"
            >
              <span className="material-icons mr-2">logout</span>
              Logout
            </button>
          </li>
        </ul>
      </div>

      {/* Main Content */}
      <div className="flex-1 bg-gray-100 ml-64 overflow-auto">
        <div className="max-w-7xl mx-auto">{children}</div>
      </div>
    </div>
  );
};

export default Layout;
   