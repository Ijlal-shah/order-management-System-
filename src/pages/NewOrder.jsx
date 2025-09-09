import { useState } from "react";
import axios from "axios";
import { TextField, Button, Container, Typography, Card } from "@mui/material";
import Layout from "../component/Layout";

const CreateOrder = () => {
  const [customerId, setCustomerId] = useState("");
  const [orderDate, setOrderDate] = useState(new Date().toISOString()); // Default to current date
  const [status, setStatus] = useState(0);
  const [orderItems, setOrderItems] = useState([
    { productId: "", quantity: "", subtotal: "", productPrice: "" }
  ]);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const handleItemChange = (index, field, value) => {
    const updatedItems = [...orderItems];
    updatedItems[index][field] = value;
    setOrderItems(updatedItems);
  };

  const addOrderItem = () => {
    setOrderItems([...orderItems, { productId: "", quantity: "", subtotal: "", productPrice: "" }]);
  };

  const removeOrderItem = (index) => {
    setOrderItems(orderItems.filter((_, i) => i !== index));
  };

  const handleSubmit = async () => {
    setLoading(true);
    setMessage("");

    const orderData = {
      customerId: Number(customerId),
      orderDate,
      status: Number(status),
      orderItems: orderItems.map(item => ({
        productId: Number(item.productId),
        quantity: Number(item.quantity),
        subtotal: Number(item.subtotal),
        productPrice: Number(item.productPrice)
      }))
    };
    const token = localStorage.getItem("authToken"); // Retrieve JWT token from localStorage

    if (!token) {
      console.error("No authentication token found.");
      return;
    }
    try {
      const response = await axios.post("https://localhost:7253/api/Orders", orderData, {
        headers: {
          "Authorization": `Bearer ${token}`,
          "Content-Type": "application/json",
        },
      });
console.log("respnceeeeeeeeeeee",response)
      if (response.status === 201) {
        setMessage("Order successfully created!");
      }
    } catch (error) {
      setMessage("Error creating order. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Layout>
    <Container className="flex justify-center items-center h-screen">
      <Card className="p-8 shadow-xl w-full max-w-lg">
        <Typography variant="h4" className="text-center mb-4">Create Order</Typography>

        <TextField
          fullWidth
          label="Customer ID"
          margin="normal"
          type="number"
          value={customerId}
          onChange={(e) => setCustomerId(e.target.value)}
        />

        <TextField
          fullWidth
          // label="Order Date"
          margin="normal"
          type="datetime-local"
          value={orderDate}
          onChange={(e) => setOrderDate(e.target.value)}
        />

        <TextField
          fullWidth
          label="Status"
          margin="normal"
          type="number"
          value={status}
          onChange={(e) => setStatus(e.target.value)}
        />

        <Typography variant="h6" className="mt-4">Order Items</Typography>
        {orderItems.map((item, index) => (
          <div key={index} className="flex gap-2 mt-2">
            <TextField
              label="Product ID"
              type="number"
              value={item.productId}
              onChange={(e) => handleItemChange(index, "productId", e.target.value)}
            />
            <TextField
              label="Quantity"
              type="number"
              value={item.quantity}
              onChange={(e) => handleItemChange(index, "quantity", e.target.value)}
            />
            <TextField
              label="Subtotal"
              type="number"
              value={item.subtotal}
              onChange={(e) => handleItemChange(index, "subtotal", e.target.value)}
            />
            <TextField
              label="Price"
              type="number"
              value={item.productPrice}
              onChange={(e) => handleItemChange(index, "productPrice", e.target.value)}
            />
            <Button color="secondary" onClick={() => removeOrderItem(index)}>Remove</Button>
          </div>
        ))}

        <Button className="mt-4 bg-green-600 text-white" onClick={addOrderItem}>
          Add Item
        </Button>

        <Button
          fullWidth
          variant="contained"
          className="mt-4 bg-blue-600 text-white"
          onClick={handleSubmit}
          disabled={loading}
        >
          {loading ? "Submitting..." : "Create Order"}
        </Button>

        {message && <Typography className="text-center mt-4">{message}</Typography>}
      </Card>
    </Container>
    </Layout>
  );
};

export default CreateOrder;
