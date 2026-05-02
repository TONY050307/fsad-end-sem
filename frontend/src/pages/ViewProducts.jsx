import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { toast } from 'react-toastify';

const ViewProducts = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const response = await axios.get('http://localhost:8080/api/products');
      setProducts(response.data);
      setLoading(false);
    } catch (error) {
      toast.error('Failed to load products');
      setLoading(false);
    }
  };

  const deleteProduct = async (id) => {
    if (window.confirm('Are you sure you want to delete this product?')) {
      try {
        await axios.delete(`http://localhost:8080/api/products/${id}`);
        toast.success('Product deleted successfully');
        fetchProducts(); // Auto refresh
      } catch (error) {
        toast.error('Failed to delete product');
      }
    }
  };

  const filteredProducts = products.filter(product =>
    product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    product.description.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="container py-4">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2 className="fw-bold" style={{ color: 'var(--text-dark)' }}>Product Inventory</h2>
        <Link to="/add-product" className="btn btn-primary-custom">
          <i className="bi bi-plus-lg me-2"></i>Add Product
        </Link>
      </div>

      <div className="card dashboard-card mb-4 p-3 border-0">
        <div className="input-group">
          <span className="input-group-text bg-white border-end-0">
            <i className="bi bi-search text-muted"></i>
          </span>
          <input
            type="text"
            className="form-control border-start-0 ps-0 shadow-none"
            placeholder="Search products by name or description..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      {loading ? (
        <div className="spinner-container">
          <div className="spinner-border text-primary" role="status" style={{ width: '3rem', height: '3rem' }}>
            <span className="visually-hidden">Loading...</span>
          </div>
        </div>
      ) : (
        <div className="custom-table-container">
          <div className="table-responsive">
            <table className="table table-hover align-middle mb-0">
              <thead>
                <tr>
                  <th scope="col">ID</th>
                  <th scope="col">Product Name</th>
                  <th scope="col">Description</th>
                  <th scope="col">Price</th>
                  <th scope="col">Qty</th>
                  <th scope="col">Status</th>
                  <th scope="col">Date added</th>
                  <th scope="col" className="text-center">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredProducts.length === 0 ? (
                  <tr>
                    <td colSpan="8" className="text-center py-5 text-muted">
                      <i className="bi bi-inbox fs-1 d-block mb-3"></i>
                      No products found
                    </td>
                  </tr>
                ) : (
                  filteredProducts.map((product) => (
                    <tr key={product.id}>
                      <td className="fw-bold text-muted">#{product.id}</td>
                      <td className="fw-semibold">{product.name}</td>
                      <td>
                        <span className="d-inline-block text-truncate" style={{ maxWidth: '150px' }}>
                          {product.description}
                        </span>
                      </td>
                      <td className="fw-bold">${product.price.toFixed(2)}</td>
                      <td>{product.quantity}</td>
                      <td>
                        <span className={`badge rounded-pill ${product.status === 'Active' ? 'bg-success' : 'bg-danger'}`}>
                          {product.status}
                        </span>
                      </td>
                      <td>{product.date}</td>
                      <td className="text-center">
                        <Link to={`/update-product/${product.id}`} className="btn btn-sm btn-outline-primary me-2 rounded-circle" title="Edit">
                          <i className="bi bi-pencil"></i>
                        </Link>
                        <button onClick={() => deleteProduct(product.id)} className="btn btn-sm btn-outline-danger rounded-circle" title="Delete">
                          <i className="bi bi-trash"></i>
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};

export default ViewProducts;
