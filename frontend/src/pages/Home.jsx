import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';

const Home = () => {
  const [stats, setStats] = useState({
    total: 0,
    active: 0,
    totalValue: 0,
  });

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      const response = await axios.get('http://localhost:8080/api/products');
      const products = response.data;
      
      const total = products.length;
      const active = products.filter(p => p.status === 'Active').length;
      const totalValue = products.reduce((acc, curr) => acc + (curr.price * curr.quantity), 0);
      
      setStats({ total, active, totalValue });
    } catch (error) {
      console.error('Error fetching stats', error);
    }
  };

  return (
    <div className="container py-4">
      <div className="p-5 mb-4 bg-white rounded-3 shadow-sm border-0 dashboard-card">
        <div className="container-fluid py-2">
          <h1 className="display-5 fw-bold" style={{ color: 'var(--primary-color)' }}>
            Welcome to ProductManager
          </h1>
          <p className="col-md-8 fs-4 text-muted">
            The complete solution for managing your enterprise inventory. Add, update, and track your products with ease.
          </p>
          <Link to="/add-product" className="btn btn-primary-custom btn-lg mt-3">
            <i className="bi bi-plus-circle me-2"></i>Add New Product
          </Link>
        </div>
      </div>

      <div className="row g-4 mt-2">
        <div className="col-md-4">
          <div className="card dashboard-card h-100 text-center py-4">
            <div className="card-body">
              <i className="bi bi-box-seam display-4 mb-3" style={{ color: 'var(--primary-color)' }}></i>
              <h5 className="card-title text-muted">Total Products</h5>
              <h2 className="display-6 fw-bold">{stats.total}</h2>
            </div>
          </div>
        </div>
        <div className="col-md-4">
          <div className="card dashboard-card h-100 text-center py-4">
            <div className="card-body">
              <i className="bi bi-check-circle display-4 mb-3 text-success"></i>
              <h5 className="card-title text-muted">Active Products</h5>
              <h2 className="display-6 fw-bold">{stats.active}</h2>
            </div>
          </div>
        </div>
        <div className="col-md-4">
          <div className="card dashboard-card h-100 text-center py-4">
            <div className="card-body">
              <i className="bi bi-currency-dollar display-4 mb-3 text-warning"></i>
              <h5 className="card-title text-muted">Total Inventory Value</h5>
              <h2 className="display-6 fw-bold">${stats.totalValue.toFixed(2)}</h2>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
