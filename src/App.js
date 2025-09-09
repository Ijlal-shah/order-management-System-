import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Dashboard from "./pages/Dashboard";
import Orders from "./pages/Orders";
import Login from "./pages/Login";
// import Layout from "./component/Layout";
// import Signin from "./pages/Signin";
import NewOrder from "./pages/NewOrder";
import Product from "./pages/Products/Product";
import CreateProduct from "./pages/Products/CreateProduct";
import EditProduct from "./pages/Products/EditProduct";
import PrivateRoute from "./Routes/PrivateRoute";
import Unauthorized from "./pages/Unauthorized";
import InventoryPage from "./pages/InventoryPage";


function App() {
  return (
    <Router>
      <Routes>
      {/* <Route path="/" element={<Layout/>}> */}
        <Route path="/dashboard" element={<PrivateRoute><Dashboard /></PrivateRoute>} />
        <Route path="/unauthorized" element={<Unauthorized />} />
        <Route path="/order" element={<Orders />} />
        <Route path="/create-order" element={<NewOrder/>}/>
        <Route path="/product" element={<Product />} />
        <Route path="/create-product" element={<CreateProduct />} />
        <Route path="/edit-product/:id" element={<EditProduct />} />
        <Route path="/inventory" element={<InventoryPage />} />

        {/* </Route> */}
        <Route path="/" element={<Login/>}/>
         {/* <Route path="/" element={<Signin/>}/> */}
      </Routes>
    </Router>
  );
}

export default App;
