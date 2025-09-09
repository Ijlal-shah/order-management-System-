import React, { useEffect, useState } from "react";
import axios from "axios";
import {
  Table,
  TableHead,
  TableBody,
  TableRow,
  TableCell,
  TablePagination,
  IconButton,
  Paper,
  Typography,
  Box,
} from "@mui/material";
import { Edit, Delete } from "@mui/icons-material";
import Layout from "../component/Layout";
import Swal from "sweetalert2";

const InventoryPage = () => {
  const [inventory, setInventory] = useState([]);
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(5);

  useEffect(() => {
    fetchInventory();
  }, []);

  const fetchInventory = async () => {
    const token = localStorage.getItem("authToken");
    if (!token) {
      console.error("No auth token found! Please login.");
      return;
    }

    try {
      const res = await axios.get("https://localhost:7253/api/Inventories", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setInventory(res.data);
    } catch (err) {
      console.error("Error fetching inventory:", err);
    }
  };

  // 🔥 Edit function using SweetAlert2
  const handleEdit = async (item) => {
    const { value: formValues } = await Swal.fire({
      title: "Edit Inventory Item",
      html: `
        <input id="productId" class="swal2-input" value="${item.productId}" placeholder="Product Name">
        <input id="productName" class="swal2-input" value="${item.productName}" placeholder="Product Name">
        <input id="quantity" class="swal2-input" type="number" value="${item.quantity}" placeholder="Quantity">
      `,
      focusConfirm: false,
      showCancelButton: true,
      preConfirm: () => {
        return {
        //   productId: document.getElementById("productid").value,   
          productName: document.getElementById("productName").value,
          quantity: document.getElementById("quantity").value,
        };
      },
    });

    if (!formValues) return;

    try {
      const token = localStorage.getItem("authToken");
      await axios.put(
        `https://localhost:7253/api/Inventories/${item.id}`,
        { 
          productName: formValues.productName, 
          quantity: parseInt(formValues.quantity, 10),
          reserved: item.reserved, // Keep existing reserved value
        },
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      Swal.fire("Success!", "Inventories updated sucessfully.", "success");
      fetchInventory(); // Refresh inventory
    } catch (error) {
      Swal.fire("Error!", "Failed to update Inventories.", "error");
      console.error("Error updating product:", error);
    }
  };

  // 🔥 Delete function with confirmation
  const handleDelete = async (id) => {
    const token = localStorage.getItem("authToken");
    if (!token) {
      console.error("No auth token found! Please login.");
      return;
    }

    const confirmDelete = await Swal.fire({
      title: "Are you sure?",
      text: "This action cannot be undone!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#d33",
      cancelButtonColor: "#3085d6",
      confirmButtonText: "Yes, delete it!",
    });

    if (!confirmDelete.isConfirmed) return;

    try {
      await axios.delete(`https://localhost:7253/api/Inventories/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });

      Swal.fire("Deleted!", "Product has been deleted.", "success");
      fetchInventory(); // Refresh inventory after deletion
    } catch (error) {
      Swal.fire("Error!", "Failed to delete product.", "error");
      console.error("Error deleting product:", error);
    }
  };

  const handleChangePage = (event, newPage) => setPage(newPage);
  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };

  return (
    <Layout>
      <Box sx={{ padding: "30px", backgroundColor: "#f4f6f8", minHeight: "100vh" }}>
        <Paper sx={{ padding: "20px", borderRadius: "10px", boxShadow: 3 }}>

          <Typography variant="h5" sx={{ marginBottom: "15px", fontWeight: "bold" }}>
            📦 Inventory Management
          </Typography>

          <Table sx={{ minWidth: 650 }}>
            <TableHead sx={{ backgroundColor: "#008080" }}>
              <TableRow>
                <TableCell sx={{ color: "white", fontWeight: "bold" }}>Product ID</TableCell>
                <TableCell sx={{ color: "white", fontWeight: "bold" }}>Product Name</TableCell>
                <TableCell sx={{ color: "white", fontWeight: "bold" }}>Quantity</TableCell>
                <TableCell sx={{ color: "white", fontWeight: "bold" }}>Reserved</TableCell>
                <TableCell sx={{ color: "white", fontWeight: "bold" }}>Actions</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {inventory.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage).map((item) => (
                <TableRow key={item.id} sx={{ "&:hover": { backgroundColor: "#f0f0f0" } }}>
                  <TableCell>{item.productId}</TableCell>
                  <TableCell>{item.productName}</TableCell>
                  <TableCell>{item.quantity}</TableCell>
                  <TableCell>{item.reserved}</TableCell>
                  <TableCell>
                    {/* Edit Button */}
                    <IconButton color="primary" onClick={() => handleEdit(item)}>
                      <Edit />
                    </IconButton>
                    {/* Delete Button */}
                    <IconButton color="error" onClick={() => handleDelete(item.id)} sx={{ marginLeft: "10px" }}>
                      <Delete />
                    </IconButton>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>

          <TablePagination
            component="div"
            count={inventory.length}
            page={page}
            rowsPerPage={rowsPerPage}
            onPageChange={handleChangePage}
            onRowsPerPageChange={handleChangeRowsPerPage}
            sx={{ mt: 2 }}
          />
        </Paper>
      </Box>
    </Layout>
  );
};

export default InventoryPage;
