  import { useState } from "react";
  import { useNavigate } from "react-router-dom";
  import { TextField, Button, Container, Typography, Card } from "@mui/material";
  import axios from "axios";
  import Layout from "../../component/Layout";
  import Swal from "sweetalert2";
  import { Link } from "react-router-dom";

  const CreateProduct = () => {
    const [productName, setProductName] = useState("");
    const [description, setDescription] = useState("");
    const [price, setPrice] = useState("");
    const [quantity, setQuantity] = useState("");
    const navigate = useNavigate();
    const token = localStorage.getItem("authToken"); // Retrieve JWT token from localStorage

    const handleCreateProduct = async () => {
      try {
        await axios.post(
          "https://localhost:7253/api/Products",
          {
            productName,
            description,
            price: parseFloat(price),
            quantity: parseInt(quantity, 10),
          },
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );
        Swal.fire({
          title: 'Success!',
          text: 'Product Created successfully!',
          icon: 'success',
          confirmButtonText: 'OK',
        })
        // alert("Product created successfully!");
        navigate("/product");
      } catch (error) {
        Swal.fire({
          title: 'Error!',
          text: 'Failed to Created product. Please try again.',
          icon: 'error',
          confirmButtonText: 'OK',
        });
        console.error("Error creating product:", error);
      }
    };
    

    return (
      <Layout>
    <Container maxWidth="xl" className="!p-0 !m-0">
  <div className="min-h-screen flex items-center justify-center bg-gray-100 relative">
    
    {/* Back Button */}
    <Link to="/dashboard" className="absolute top-6 left-6">
      <Button
        variant="contained"
        className="bg-red-600 hover:bg-red-700 text-white px-6 py-2 rounded-md shadow-md"
      >
        ← Back to Dashboard
      </Button>
    </Link>

    {/* Form Card */}
    <Card className="p-10 shadow-2xl w-full max-w-md bg-white">
      <Typography variant="h5" className="text-center mb-6 font-semibold">
        Add New Product
      </Typography>

      <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); handleCreateProduct(); }}>
        <TextField
          fullWidth
          label="Product Name"
          value={productName}
          onChange={(e) => setProductName(e.target.value)}
        />
        <TextField
          fullWidth
          label="Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />
        <TextField
          fullWidth
          label="Price"
          type="number"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
        />
        <TextField
          fullWidth
          label="Quantity"
          type="number"
          value={quantity}
          onChange={(e) => setQuantity(e.target.value)}
        />
        <Button
          type="submit"
          variant="contained"
          fullWidth
          className="mt-2 bg-blue-600 hover:bg-blue-700 text-white"
        >
          Add Product
        </Button>
      </form>
    </Card>
  </div>
</Container>

    </Layout>
    
    );
  };

  export default CreateProduct;
