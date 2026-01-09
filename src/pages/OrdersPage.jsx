import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useOrders } from '../contexts/OrdersContext';
import OrderCard from '../components/OrderCard';
import OrderForm from '../components/OrderForm';
import OrderDetailsModal from '../components/OrderDetailsModal';
import Loading from '../components/Loading';

function OrdersPage() {
  const { user, logout } = useAuth();
  const { orders, loading, error, deleteOrder } = useOrders();
  const [showForm, setShowForm] = useState(false);
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [filter, setFilter] = useState('ALL');
  const [editingOrder, setEditingOrder] = useState(null);

  if (loading) {
    return <Loading />;
  }

  const filteredOrders = orders.filter((order) => {
    if (filter === 'ALL') return true;
    return order.status === filter;
  });

  const pageStyle = {
    minHeight: '100vh',
    backgroundColor: '#f5f5f5',
    fontFamily: 'Arial, sans-serif',
  };

  const headerStyle = {
    backgroundColor: '#007bff',
    color: 'white',
    padding: '20px',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
  };

  const headerTitleStyle = {
    margin: 0,
    fontSize: '1.8rem',
  };

  const headerContentStyle = {
    display: 'flex',
    alignItems: 'center',
    gap: '20px',
  };

  const userInfoStyle = {
    fontSize: '0.95rem',
  };

  const logoutButtonStyle = {
    padding: '8px 16px',
    backgroundColor: '#dc3545',
    color: 'white',
    border: 'none',
    borderRadius: '4px',
    cursor: 'pointer',
    fontSize: '0.9rem',
    fontWeight: '500',
  };

  const containerStyle = {
    maxWidth: '1200px',
    margin: '0 auto',
    padding: '20px',
  };

  const controlsStyle = {
    backgroundColor: 'white',
    padding: '20px',
    borderRadius: '8px',
    marginBottom: '20px',
    boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
  };

  const buttonGroupStyle = {
    display: 'flex',
    gap: '10px',
    flexWrap: 'wrap',
    marginBottom: '15px',
  };

  const buttonStyle = {
    padding: '10px 16px',
    border: 'none',
    borderRadius: '4px',
    cursor: 'pointer',
    fontWeight: '500',
    fontSize: '0.9rem',
  };

  const primaryButtonStyle = {
    ...buttonStyle,
    backgroundColor: '#28a745',
    color: 'white',
  };

  const filterButtonStyle = (isActive) => ({
    ...buttonStyle,
    backgroundColor: isActive ? '#007bff' : '#e9ecef',
    color: isActive ? 'white' : '#333',
  });

  const filtersStyle = {
    display: 'flex',
    gap: '8px',
    flexWrap: 'wrap',
  };

  const ordersListStyle = {
    backgroundColor: 'white',
    borderRadius: '8px',
    padding: '20px',
    boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
  };

  const emptyMessageStyle = {
    textAlign: 'center',
    color: '#666',
    padding: '40px',
    fontSize: '1.1rem',
  };

  const handleDeleteOrder = async (orderId) => {
    try {
      await deleteOrder(orderId);
    } catch (err) {
      console.error('Error deleting:', err);
    }
  };

  const handleEditOrder = (order) => {
    setEditingOrder(order);
    setShowForm(true);
  };

  const handleCloseForm = () => {
    setShowForm(false);
    setEditingOrder(null);
  };

  return (
    <div style={pageStyle}>
      <header style={headerStyle}>
        <h1 style={headerTitleStyle}>Order Management</h1>
        <div style={headerContentStyle}>
          <div style={userInfoStyle}>
            <strong>{user?.email}</strong>
          </div>
          <button
            style={logoutButtonStyle}
            onClick={async () => {
              await logout();
              window.location.href = '/';
            }}
          >
            Logout
          </button>
        </div>
      </header>

      <div style={containerStyle}>
        {error && (
          <div
            style={{
              backgroundColor: '#f8d7da',
              color: '#721c24',
              padding: '12px',
              borderRadius: '4px',
              marginBottom: '20px',
            }}
          >
            {error}
          </div>
        )}

        {showForm && (
          <OrderForm editingOrder={editingOrder} onOrderCreated={handleCloseForm} />
        )}

        <div style={controlsStyle}>
          <div style={buttonGroupStyle}>
            <button
              style={primaryButtonStyle}
              onClick={() => setShowForm(!showForm)}
            >
              {showForm ? 'Cancel' : '+ Create Order'}
            </button>
          </div>

          <div>
            <label style={{ fontWeight: '600', marginRight: '10px' }}>
              Filter by status:
            </label>
            <div style={filtersStyle}>
              {['ALL', 'OPEN', 'ASSIGNED', 'DELIVERED', 'APPROVED', 'REJECTED'].map(
                (status) => (
                  <button
                    key={status}
                    style={filterButtonStyle(filter === status)}
                    onClick={() => setFilter(status)}
                  >
                    {status === 'ALL' ? 'All' : status}
                  </button>
                )
              )}
            </div>
          </div>
        </div>

        <div style={ordersListStyle}>
          {filteredOrders.length === 0 ? (
            <div style={emptyMessageStyle}>
              No orders in this category
            </div>
          ) : (
            <>
              <h3>Total: {filteredOrders.length} orders</h3>
              {filteredOrders.map((order) => (
                <OrderCard
                  key={order.id}
                  order={order}
                  onEdit={handleEditOrder}
                  onDelete={handleDeleteOrder}
                  onDetails={setSelectedOrder}
                />
              ))}
            </>
          )}
        </div>
      </div>

      {selectedOrder && (
        <OrderDetailsModal
          order={selectedOrder}
          onClose={() => setSelectedOrder(null)}
        />
      )}
    </div>
  );
}

export default OrdersPage;
