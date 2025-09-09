import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { PieChart, Pie, Cell, ResponsiveContainer } from "recharts";
import Layout from "../component/Layout"; // Import Layout component
import axios from "axios";

const Dashboard = () => {
  const [totalOrders, setTotalOrders] = useState(0);
  const [recentOrders, setRecentOrders] = useState([]);
  const [data, setData] = useState([
    { name: "Completed", value: 65 },
    { name: "Pending", value: 20 },
    { name: "Shipped", value: 15 },
  ]);

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const token = localStorage.getItem("authToken");
        if (!token) {
          console.error("No authentication token found.");
          return;
        }
        const response = await axios.get("https://localhost:7253/api/Orders/", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        const orders = response.data || [];
        setTotalOrders(orders.length + 1);

        const sortedOrders = orders.sort(
          (a, b) => new Date(b.orderDate) - new Date(a.orderDate)
        );

        setRecentOrders(sortedOrders.slice(0, 5));
      } catch (error) {
        console.error("Error fetching orders:", error);
      }
    };
    fetchOrders();
  }, []);

  return (
    <Layout> {/* Wrap content inside Layout */}
      <div className="container mx-auto p-6">
        <h1 className="text-4xl font-bold text-center text-gray-800 mb-8">
          Order Management Dashboard
        </h1>
        {/* Key Metrics Section */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Total Orders */}
          <div className="bg-teal-100 p-6 rounded-lg shadow-lg flex flex-col items-center">
            <h2 className="text-lg font-semibold text-gray-700">Total Orders</h2>
            <p className="text-2xl font-bold text-gray-900">{totalOrders}</p>
          </div>
          {/* Orders Summary */}
          <div className="bg-teal-100 p-6 rounded-lg shadow-lg flex flex-col items-center">
            <h2 className="text-lg font-semibold text-gray-700">Orders Summary</h2>
            <ResponsiveContainer width="100%" height={200}>
              <PieChart>
                <Pie data={data} dataKey="value" outerRadius={60} fill="#8884d8">
                  {data.map((entry, index) => (
                    <Cell
                      key={index}
                      fill={
                        entry.name === "Completed"
                          ? "#4caf50"
                          : entry.name === "Pending"
                            ? "#f44336"
                            : "#ff9800"
                      }
                    />
                  ))}
                </Pie>
              </PieChart>
            </ResponsiveContainer>
          </div>

          {/* Action Buttons */}
          <div className="bg-teal-100 p-6 rounded-lg shadow-lg flex flex-col items-center">
            <h2 className="text-lg font-semibold text-gray-700">Quick Actions</h2>
            <div className="flex flex-col gap-4">
              <Link to="/order" className="w-full">
                <button className="bg-blue-500 ml-6 mt-4 text-white font-semibold py-2 px-4 rounded-lg hover:bg-blue-600 transition-all">
                  View Orders
                </button>
              </Link>
              <Link to="/create-order" className="w-full">
                <button className="bg-green-500 text-white font-semibold py-2 px-4 rounded-lg hover:bg-green-600 transition-all">
                  Create New Order
                </button>
              </Link>
            </div>
          </div>
        </div>

        {/* Recent Orders Section */}
        <div className="mt-8">
          <h2 className="text-2xl font-bold text-gray-800 mb-6">Recent Orders</h2>

          <div className="bg-white p-6 shadow-lg rounded-lg overflow-x-auto">
            <table className="min-w-full table-auto border-collapse">
              <thead className="bg-teal-600 text-white">
                <tr>
                  <th className="px-4 py-2 text-left">Order ID</th>
                  <th className="px-4 py-2 text-left">Order Date</th>
                  <th className="px-4 py-2 text-left">Product ID</th>
                  <th className="px-4 py-2 text-left">Quantity</th>
                  <th className="px-4 py-2 text-left">Price</th>
                  <th className="px-4 py-2 text-left">Subtotal</th>
                  <th className="px-4 py-2 text-left">Status</th>
                </tr>
              </thead>
              <tbody>
                {recentOrders?.map((order) => (
                  <React.Fragment key={order.id}>
                    {order.orderItems?.length > 0 ? (
                      order.orderItems.map((item, index) => (
                        <tr key={index} className="border-b">
                          {/* Show Order ID and Order Date only for the first row of each order */}
                          {index === 0 && (
                            <>
                              <td rowSpan={order.orderItems.length} className="px-4 py-2 border-r">{order.id}</td>
                              <td rowSpan={order.orderItems.length} className="px-4 py-2 border-r">
                                {new Date(order.orderDate).toLocaleDateString()}
                              </td>
                            </>
                          )}
                          <td className="px-4 py-2">{item.productId}</td>
                          <td className="px-4 py-2">{item.quantity}</td>
                          <td className="px-4 py-2">${item.productPrice.toFixed(2)}</td>
                          <td className="px-4 py-2">${item.subtotal.toFixed(2)}</td>
                          {index === 0 && (
                            <td rowSpan={order.orderItems.length} className="px-4 py-2 border-l">{order.status}</td>
                          )}
                        </tr>
                      ))
                    ) : (
                      <tr className="border-b">
                        <td className="px-4 py-2">{order.id}</td>
                        <td className="px-4 py-2">{new Date(order.orderDate).toLocaleDateString()}</td>
                        <td colSpan="4" className="px-4 py-2 text-center">No items found.</td>
                        <td className="px-4 py-2">{order.status}</td>
                      </tr>
                    )}
                  </React.Fragment>
                ))}
              </tbody>
            </table>
          </div>
        </div>

      </div>
    </Layout>
  );
};

export default Dashboard;
