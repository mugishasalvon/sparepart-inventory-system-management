import { useState, useEffect } from 'react';
import api from '../api';

export default function Dashboard() {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    console.log('Loading dashboard data...');
    api.get('/reports/dashboard')
      .then(r => {
        console.log('Dashboard data received:', r.data);
        setStats(r.data);
        setError(null);
      })
      .catch(err => {
        console.error('Dashboard error:', err);
        setError(err.response?.data?.error || err.message || 'Failed to load dashboard');
      })
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <div className="loading">Loading dashboard...</div>;
  if (error) return (
    <div className="error-container">
      <h2>📊 Dashboard & Reports</h2>
      <div className="error">Error: {error}</div>
      <button onClick={() => window.location.reload()}>Retry</button>
    </div>
  );
  if (!stats) return <div className="error">No dashboard data available</div>;

  return (
    <div>
      <h2>📊 Dashboard & Reports</h2>
      
      <div className="dashboard-grid">
        {/* Stock In Cards */}
        <div className="report-card stock-in">
          <div className="card-header">
            <h3>📥 Stock In</h3>
            <span className="card-icon">⬆️</span>
          </div>
          <div className="card-stats">
            <div className="stat-item">
              <span className="stat-number">{stats.stockIn.total_stock_in_records}</span>
              <span className="stat-label">Total Records</span>
            </div>
            <div className="stat-item">
              <span className="stat-number">{stats.stockIn.total_stock_in_quantity}</span>
              <span className="stat-label">Total Quantity</span>
            </div>
            <div className="stat-item">
              <span className="stat-number">{stats.stockIn.unique_parts_stocked_in}</span>
              <span className="stat-label">Unique Parts</span>
            </div>
          </div>
        </div>

        {/* Stock Out Cards */}
        <div className="report-card stock-out">
          <div className="card-header">
            <h3>📤 Stock Out</h3>
            <span className="card-icon">⬇️</span>
          </div>
          <div className="card-stats">
            <div className="stat-item">
              <span className="stat-number">{stats.stockOut.total_stock_out_records}</span>
              <span className="stat-label">Total Records</span>
            </div>
            <div className="stat-item">
              <span className="stat-number">{stats.stockOut.total_stock_out_quantity}</span>
              <span className="stat-label">Total Quantity</span>
            </div>
            <div className="stat-item">
              <span className="stat-number">${parseFloat(stats.stockOut.total_stock_out_value || 0).toFixed(2)}</span>
              <span className="stat-label">Total Value</span>
            </div>
          </div>
        </div>

        {/* Current Inventory */}
        <div className="report-card inventory">
          <div className="card-header">
            <h3>📦 Current Inventory</h3>
            <span className="card-icon">📋</span>
          </div>
          <div className="card-stats">
            <div className="stat-item">
              <span className="stat-number">{stats.inventory.total_spare_parts}</span>
              <span className="stat-label">Total Parts</span>
            </div>
            <div className="stat-item">
              <span className="stat-number">{stats.inventory.total_current_stock}</span>
              <span className="stat-label">Current Stock</span>
            </div>
            <div className="stat-item">
              <span className="stat-number">${parseFloat(stats.inventory.total_inventory_value || 0).toFixed(2)}</span>
              <span className="stat-label">Total Value</span>
            </div>
          </div>
        </div>

        {/* Recent Activity */}
        <div className="report-card activity">
          <div className="card-header">
            <h3>🕒 Recent Activity (30 Days)</h3>
            <span className="card-icon">📈</span>
          </div>
          <div className="card-stats">
            <div className="stat-item">
              <span className="stat-number">{stats.recentActivity.recent_stock_in}</span>
              <span className="stat-label">Stock In</span>
            </div>
            <div className="stat-item">
              <span className="stat-number">{stats.recentActivity.recent_stock_out}</span>
              <span className="stat-label">Stock Out</span>
            </div>
            <div className="stat-item">
              <span className="stat-number">{stats.lowStock}</span>
              <span className="stat-label">Low Stock Items</span>
            </div>
          </div>
        </div>

        {/* Summary Card */}
        <div className="report-card summary">
          <div className="card-header">
            <h3>💰 Financial Summary</h3>
            <span className="card-icon">💵</span>
          </div>
          <div className="card-stats">
            <div className="stat-item">
              <span className="stat-number">${parseFloat(stats.inventory.avg_unit_price || 0).toFixed(2)}</span>
              <span className="stat-label">Avg Unit Price</span>
            </div>
            <div className="stat-item">
              <span className="stat-number">{stats.stockOut.unique_parts_stocked_out}</span>
              <span className="stat-label">Parts Sold</span>
            </div>
            <div className="stat-item">
              <span className="stat-number">
                {stats.inventory.total_current_stock > 0 ? 
                  ((stats.stockOut.total_stock_out_quantity / (stats.stockOut.total_stock_out_quantity + stats.inventory.total_current_stock)) * 100).toFixed(1) + '%'
                  : '0%'
                }
              </span>
              <span className="stat-label">Turnover Rate</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}