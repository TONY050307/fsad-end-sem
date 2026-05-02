import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import axios from 'axios';
import { toast } from 'react-toastify';

const UpdateProduct = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState({
    name: '',
    description: '',
    status: 'Active',
    price: '',
    quantity: ''
  });
  const [loading, setLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    fetchProduct();
  }, [id]);

  const fetchProduct = async () => {
    try {
      const response = await axios.get(`http://localhost:8080/api/products/${id}`);
      setProduct(response.data);
      setLoading(false);
    } catch (error) {
      toast.error('Failed to fetch product details');
      navigate('/view-products');
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setProduct({ ...product, [name]: value });
  };

  const validate = () => {
    if (!product.name.trim()) {
      toast.warning('Product name is required');
      return false;
    }
    if (product.price <= 0 || isNaN(product.price)) {
      toast.warning('Please enter a valid price greater than 0');
      return false;
    }
    if (product.quantity < 0 || isNaN(product.quantity)) {
      toast.warning('Quantity cannot be negative');
      return false;
    }
    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);
    try {
      await axios.put(`http://localhost:8080/api/products/${id}`, {
        ...product,
        price: parseFloat(product.price),
        quantity: parseInt(product.quantity, 10)
      });
      toast.success('Product updated successfully!');
      navigate('/view-products');
    } catch (error) {
      toast.error('Failed to update product');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="spinner-container">
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
      </div>
    );
  }

  return (
    <div className="container py-4">
      <div className="row justify-content-center">
        <div className="col-lg-8">
          <div className="form-card">
            <h2 className="mb-4 fw-bold" style={{ color: 'var(--primary-color)' }}>
              <i className="bi bi-pencil-square me-2"></i>Edit Product
            </h2>
            <form onSubmit={handleSubmit}>
              <div className="row g-3">
                <div className="col-md-12 mb-3">
                  <label className="form-label fw-semibold">Product Name <span className="text-danger">*</span></label>
                  <input
                    type="text"
                    className="form-control"
                    name="name"
                    value={product.name}
                    onChange={handleChange}
                    required
                  />
                </div>
                
                <div className="col-md-6 mb-3">
                  <label className="form-label fw-semibold">Price ($) <span className="text-danger">*</span></label>
                  <input
                    type="number"
                    step="0.01"
                    className="form-control"
                    name="price"
                    value={product.price}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="col-md-6 mb-3">
                  <label className="form-label fw-semibold">Quantity <span className="text-danger">*</span></label>
                  <input
                    type="number"
                    className="form-control"
                    name="quantity"
                    value={product.quantity}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="col-md-12 mb-3">
                  <label className="form-label fw-semibold">Status</label>
                  <select
                    className="form-select"
                    name="status"
                    value={product.status}
                    onChange={handleChange}
                  >
                    <option value="Active">Active</option>
                    <option value="Inactive">Inactive</option>
                    <option value="Out of Stock">Out of Stock</option>
                  </select>
                </div>

                <div className="col-md-12 mb-4">
                  <label className="form-label fw-semibold">Description</label>
                  <textarea
                    className="form-control"
                    name="description"
                    value={product.description}
                    onChange={handleChange}
                    rows="4"
                  ></textarea>
                </div>

                <div className="col-12 text-end">
                  <button
                    type="button"
                    className="btn btn-light me-2"
                    onClick={() => navigate('/view-products')}
                  >
                    Cancel
                  </button>
                  <button 
                    type="submit" 
                    className="btn btn-primary-custom"
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? (
                      <><span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>Updating...</>
                    ) : (
                      <><i className="bi bi-save me-2"></i>Update Product</>
                    )}
                  </button>
                </div>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UpdateProduct;
