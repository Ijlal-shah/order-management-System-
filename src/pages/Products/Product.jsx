import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  Container,
  Button,
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  Typography,
  Paper,
  TablePagination,
} from "@mui/material";
import axios from "axios";
import Layout from "../../component/Layout";
import Swal from "sweetalert2";
import { useNavigate } from "react-router-dom";
const Product = () => {
  const [products, setProducts] = useState([]);
  const [page, setPage] = useState(0); // Current page
  const [rowsPerPage, setRowsPerPage] = useState(5); // Number of rows per page
  const [totalCount, setTotalCount] = useState(0); // Total product count
  const navigate = useNavigate();

  const token = localStorage.getItem("authToken"); // Retrieve JWT token from localStorage
  const userRole = localStorage.getItem("userRole"); // Get user role from localStorage


  useEffect(() => {
    if (!token) {
      console.error("No authentication token found.");
      return;
    }

    // Fetch paginated data from API
    axios
      .get("https://localhost:7253/api/Products/GetProductsWithStock", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
        // params: {
        //   _page: page + 1, // API might use 1-based indexing
        //   _limit: rowsPerPage, // Number of items per page
        // },
      })
      .then((response) => {
        setProducts(response.data); // Set the fetched products

        console.log("productsssssss", response.data)
        // setTotalCount(parseInt(response.headers["x-total-count"], 10)); // Set the total count from headers
      })
      .catch((error) => {
        if (error.response && error.response.status === 401) {
          alert("Unauthorized access. Please log in.");
        } else {
          console.error("Error fetching products:", error);
        }
      });
  }, [page, rowsPerPage, token]); // Re-fetch data when page or rowsPerPage change

  const handleDelete = async (id) => {
    try {
      const response = await axios.delete(`https://localhost:7253/api/Products/${id}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      console.log("Delete response:", response);
      setProducts(products.filter((product) => product.id !== id)); // Remove deleted product from the list
      Swal.fire({
        title: 'Success!',
        text: 'Product updated successfully!',
        icon: 'success',
        confirmButtonText: 'OK',
      }).then(() => {
        navigate('/product'); // Navigate after user clicks OK
      });
    } catch (error) {
      Swal.fire({
        title: 'Error!',
        text: 'Failed to Delete product. Please try again.',
        icon: 'error',
        confirmButtonText: 'OK',
      });
      console.error("Error deleting product:", error);
    }
  };

  const handleChangePage = (event, newPage) => {
    setPage(newPage);
  };

  // Handle rows per page change
  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0); // Reset page to 0 when rows per page changes
  };
  const paginatedOrders = products.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage);

  return (
    <Layout>
      <Container>
        <Typography variant="h4" className="mb-4 text-center">
          Product List
        </Typography>
        <div className="flex justify-between items-center mt-4 mb-4">

          {userRole !== "Customer" && (
            <Link to="/create-product" className="no-underline">
              <Button
                variant="contained"
                className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg shadow-md"
              >
                + Add Product
              </Button>
            </Link>
          )}
          {/* Back Button - Left */}


          {/* Add Product Button - Right */}

          <Link to="/dashboard" className="no-underline">
            <Button
              variant="contained"
              className="bg-red-600 hover:bg-red-700 text-white px-6 py-2 rounded-lg shadow-md"
            >
              ← Back to Dashboard
            </Button>
          </Link>
        </div>


        <Paper className="p-4 shadow-lg rounded-lg">
          <Table>
            <TableHead className="bg-teal-600 ">
              <TableRow>
                <TableCell sx={{ color: "white", fontWeight: "bold" }}>ProductID</TableCell>
                <TableCell sx={{ color: "white", fontWeight: "bold" }}>Name</TableCell>
                <TableCell sx={{ color: "white", fontWeight: "bold" }}>Description</TableCell>
                <TableCell sx={{ color: "white", fontWeight: "bold" }}>Stock Quantity</TableCell>
                <TableCell sx={{ color: "white", fontWeight: "bold" }}>Price</TableCell>

                {userRole !== "Customer" && (

                  <TableCell sx={{ color: "white", fontWeight: "bold" }}>Actions</TableCell>
                )}

              </TableRow>
            </TableHead>
            <TableBody>
              {paginatedOrders.map((product) => (
                <TableRow key={product.id}>
                  <TableCell>{product.id}</TableCell>
                  <TableCell>{product.name}</TableCell>
                  <TableCell>{product.description}</TableCell>
                  <TableCell>{product.stockQuantity}</TableCell>
                  <TableCell>${product.price}</TableCell>
                  {userRole !== "Customer" && (

                    <TableCell>
                      <Link
                        to={{
                          pathname: `/edit-product/${product.id}`,
                          state: { product },
                        }}
                      >
                        <Button variant="outlined" color="primary" className="mr-2">
                          Edit
                        </Button>
                      </Link>
                      <Button
                        variant="outlined"
                        color="secondary"
                        onClick={() => handleDelete(product.id)}
                      >
                        Delete
                      </Button>
                    </TableCell>
                  )}
                </TableRow>
              ))}
            </TableBody>
          </Table>
          <TablePagination
            rowsPerPageOptions={[5, 10, 25]} // Options for rows per page
            component="div"
            count={products.length} // Total number of orders
            rowsPerPage={rowsPerPage} // Number of rows per page
            page={page} // Current page
            onPageChange={handleChangePage} // Page change handler
            onRowsPerPageChange={handleChangeRowsPerPage} // Rows per page change handler
          />
        </Paper>
      </Container>
    </Layout>
  );
};

export default Product;
