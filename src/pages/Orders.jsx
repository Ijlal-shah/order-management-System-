import { useState, useEffect } from "react";
import { Container, Button,Typography, Table, TableBody, TableCell, TableHead, TableRow, Paper, TablePagination } from "@mui/material";
import Layout from "../component/Layout";
import axios from "axios";
// import AddIcon from '@mui/icons-material/Add';
import { useNavigate } from "react-router-dom";

const OrdersPage = () => {
  const [orders, setOrders] = useState([]);
  const [page, setPage] = useState(0); 
  const [rowsPerPage, setRowsPerPage] = useState(8); 
  const navigate = useNavigate();

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const token = localStorage.getItem("authToken"); 

        if (!token) {
          console.error("No authentication token found.");
          return;
        }

        const response = await axios.get("https://localhost:7253/api/Orders", {
          headers: {
            "Authorization": `Bearer ${token}`,
          },
        });
        setOrders(response.data);  
      } catch (error) {
        console.error("Error fetching orders:", error);
      }
    };

    fetchOrders();
  }, []);
  const handleBack = () => {
    navigate("/dashboard"); 
  };

  
  const handleChangePage = (event, newPage) => {
    setPage(newPage);
  };

  
  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0); 
  };

  
  const paginatedOrders = orders.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage);

  return (
    <Layout>
      <Container >

      <div className="flex justify-end mt-6">
  <Button
    variant="contained"
    onClick={handleBack}
     className="bg-red-600 hover:bg-red-700 text-white px-6 py-2 rounded-lg shadow-md"
  >
    ← back 
  </Button>
</div>
        <Typography variant="h4" className="text-center font-bold mb-6 text-gray-800">
          Order List
        </Typography>

        
        <Paper className="shadow-lg p-4 rounded-lg">
          
          <Table>
            
            <TableHead className="bg-teal-600">
              <TableRow>
                 <TableCell sx={{ color: "white", fontWeight: "bold" }}>Order ID</TableCell>
                 <TableCell sx={{ color: "white", fontWeight: "bold" }}>Amount</TableCell>
                 <TableCell sx={{ color: "white", fontWeight: "bold" }}>Status</TableCell>
              </TableRow>
            </TableHead>

            <TableBody>
              {paginatedOrders.map((order) => (
                <TableRow key={order.id} className="hover:bg-gray-50 transition-colors">
                  <TableCell>{order.id}</TableCell>
                  <TableCell>
              
                    ${order.orderItems.reduce((acc, item) => acc + item.subtotal, 0).toFixed(2)}
                  </TableCell>
                  <TableCell>
                    {order.status === 0 ? "Pending" : order.status === 1 ? "Shipped" : "Delivered"}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
          <TablePagination
            rowsPerPageOptions={[4, 8, 16]} 
            component="div"
            count={orders.length} 
            rowsPerPage={rowsPerPage} 
            page={page} 
            onPageChange={handleChangePage} 
            onRowsPerPageChange={handleChangeRowsPerPage} 
          />
        </Paper>
      </Container>
    </Layout>
  );
};

export default OrdersPage;
