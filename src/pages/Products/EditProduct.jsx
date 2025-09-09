import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { TextField, Button, Container, Typography, Card } from '@mui/material';
import axios from 'axios';
import Swal from 'sweetalert2';

const EditProduct = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const token = localStorage.getItem('authToken');

  const [productData, setProductData] = useState({
    productName: '',
    description: '',
    price: '',
    quantity: '',
  });

  // Fetch product data when the component mounts or when 'id' changes
  useEffect(() => {
    if (id) {
      axios
        .get(`https://localhost:7253/api/Products/${id}`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        })
        .then((response) => {
          console.log('Fetched product data:', response.data);
          setProductData({
            productName: response.data.name || '',
            description: response.data.description || '',
            price: response.data.price || 0,
            quantity: response.data.quantity || 0,
          });
        })
        .catch((error) => {
          console.error('Error fetching product data:', error);
        });
    }
  }, [id, token]);
  

  // Handle input changes
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setProductData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  // Handle form submission
  const handleSubmit = (e) => {
    e.preventDefault();
    axios
      .put(
        `https://localhost:7253/api/Products/${id}`,
        {
          productName: productData.productName,
          description: productData.description,
          price: parseFloat(productData.price),
          quantity: parseInt(productData.quantity, 10),
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      )
      .then(() => {
        Swal.fire({
          title: 'Success!',
          text: 'Product updated successfully!',
          icon: 'success',
          confirmButtonText: 'OK',
        }).then(() => {
          navigate('/product'); // Navigate after user clicks OK
        });
      })
      .catch((error) => {
        console.error('Error updating product:', error);
        Swal.fire({
          title: 'Error!',
          text: 'Failed to update product. Please try again.',
          icon: 'error',
          confirmButtonText: 'OK',
        });
      });
  };

  return (
    <Container className="flex justify-center items-center h-screen">
      <Card className="p-8 shadow-xl w-96">
        <Typography variant="h4" className="text-center mb-4">
          Edit Product
        </Typography>
        <form onSubmit={handleSubmit}>
          <TextField
            fullWidth
            label="Product Name"
            margin="normal"
            name="productName"
            value={productData.productName}
            onChange={handleInputChange}
          />
          <TextField
            fullWidth
            label="Description"
            margin="normal"
            name="description"
            value={productData.description}
            onChange={handleInputChange}
          />
          <TextField
            fullWidth
            label="Price"
            type="number"
            margin="normal"
            name="price"
            value={productData.price}
            onChange={handleInputChange}
          />
          <TextField
            fullWidth
            label="Quantity"
            type="number"
            margin="normal"
            name="quantity"
            value={productData.quantity}
            onChange={handleInputChange}
          />
          <Button
            variant="contained"
            color="primary"
            fullWidth
            className="mt-4"
            type="submit"
          >
            Update Product
          </Button>
        </form>
      </Card>
    </Container>
  );
};

export default EditProduct;
