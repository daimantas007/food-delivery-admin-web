import React, { useState } from 'react';
import { useOrders } from '../contexts/OrdersContext';

function OrderDetailsModal({ order, onClose }) {
  const { approveOrder, rejectOrder } = useOrders();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const rawCourierName =
    order.assignedCourierName ||
    order.courierFullName ||
    order.courierName ||
    order.courier ||
    (order.assignedCourier && order.assignedCourier.name);

  const isPlaceholderCourier = rawCourierName && rawCourierName.toLowerCase() === 'courier';

  const courierNameDisplay = isPlaceholderCourier
    ? 'Courier unassigned'
    : rawCourierName;

  const handleApprove = async () => {
    setLoading(true);
    setError('');
    try {
      await approveOrder(order.id);
      onClose();
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleReject = async () => {
    setLoading(true);
    setError('');
    try {
      await rejectOrder(order.id);
      onClose();
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const modalOverlayStyle = {
    position: 'fixed',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 1000,
  };

  const modalContentStyle = {
    backgroundColor: 'white',
    borderRadius: '8px',
    padding: '30px',
    maxWidth: '600px',
    maxHeight: '90vh',
    overflowY: 'auto',
    boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
  };

  const closeButtonStyle = {
    float: 'right',
    fontSize: '1.5rem',
    fontWeight: 'bold',
    cursor: 'pointer',
    color: '#666',
    background: 'none',
    border: 'none',
    padding: 0,
    marginTop: '-10px',
  };

  const titleStyle = {
    fontSize: '1.5rem',
    fontWeight: '600',
    color: '#333',
    marginBottom: '20px',
    clear: 'both',
  };

  const fieldStyle = {
    marginBottom: '15px',
    paddingBottom: '10px',
    borderBottom: '1px solid #eee',
  };

  const labelStyle = {
    fontWeight: '600',
    color: '#555',
    display: 'block',
    marginBottom: '5px',
  };

  const valueStyle = {
    color: '#333',
    fontSize: '1rem',
  };

  const statusBadgeStyle = {
    display: 'inline-block',
    padding: '5px 10px',
    borderRadius: '4px',
    fontSize: '0.9rem',
    fontWeight: '600',
    color: 'white',
    backgroundColor: getStatusColor(order.status),
  };

  const imageStyle = {
    maxWidth: '100%',
    height: 'auto',
    borderRadius: '4px',
    marginTop: '10px',
    marginBottom: '15px',
  };

  const buttonsStyle = {
    display: 'flex',
    gap: '10px',
    marginTop: '20px',
    justifyContent: 'flex-end',
  };

  const buttonStyle = {
    padding: '10px 15px',
    border: 'none',
    borderRadius: '4px',
    cursor: loading ? 'not-allowed' : 'pointer',
    fontSize: '0.95rem',
    fontWeight: '500',
    opacity: loading ? 0.7 : 1,
  };

  const approveButtonStyle = {
    ...buttonStyle,
    backgroundColor: '#28a745',
    color: 'white',
  };

  const rejectButtonStyle = {
    ...buttonStyle,
    backgroundColor: '#dc3545',
    color: 'white',
  };

  const closeButtonModalStyle = {
    ...buttonStyle,
    backgroundColor: '#6c757d',
    color: 'white',
  };

  return (
    <div style={modalOverlayStyle} onClick={onClose}>
      <div style={modalContentStyle} onClick={(e) => e.stopPropagation()}>
        <button style={closeButtonStyle} onClick={onClose}>
          ×
        </button>

        <h2 style={titleStyle}>{order.restaurantName}</h2>

        <div style={fieldStyle}>
          <label style={labelStyle}>Status</label>
          <div style={statusBadgeStyle}>{order.status}</div>
        </div>

        {/* Customer info */}
        <div style={fieldStyle}>
          <label style={labelStyle}>Customer Name</label>
          <div style={valueStyle}>{order.customerName}</div>
        </div>

        <div style={fieldStyle}>
          <label style={labelStyle}>Customer Phone</label>
          <div style={valueStyle}>{order.customerPhone}</div>
        </div>

        <div style={fieldStyle}>
          <label style={labelStyle}>Delivery Address</label>
          <div style={valueStyle}>{order.deliveryAddress}, {order.deliveryCity}</div>
        </div>

        {/* Restaurant info */}
        <div style={fieldStyle}>
          <label style={labelStyle}>Restaurant Name</label>
          <div style={valueStyle}>{order.restaurantName}</div>
        </div>

        <div style={fieldStyle}>
          <label style={labelStyle}>Restaurant Phone</label>
          <div style={valueStyle}>{order.restaurantPhone}</div>
        </div>

        <div style={fieldStyle}>
          <label style={labelStyle}>Pickup Address</label>
          <div style={valueStyle}>{order.pickupAddress}</div>
        </div>

        {/* Order Items */}
        {order.items && order.items.length > 0 && (
          <div style={fieldStyle}>
            <label style={labelStyle}>Order Items</label>
            <div style={valueStyle}>
              {order.items.map((item, idx) => (
                <div key={idx} style={{ marginBottom: '8px' }}>
                  • {item.name} × {item.quantity} = €{(item.price * item.quantity).toFixed(2)}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Totals */}
        <div style={fieldStyle}>
          <label style={labelStyle}>Total</label>
          <div style={{ ...valueStyle, fontSize: '1.3rem', fontWeight: 'bold', color: '#007bff' }}>
            €{order.totalPrice?.toFixed(2) || '0.00'}
          </div>
        </div>

        {courierNameDisplay && (
          <div style={fieldStyle}>
            <label style={labelStyle}>Assigned Courier</label>
            <div style={valueStyle}>{courierNameDisplay}</div>
          </div>
        )}

        {order.status === 'DELIVERED' && order.proofPhotoUrl && (
          <div style={fieldStyle}>
            <label style={labelStyle}>Delivery Photo</label>
            <img
              src={order.proofPhotoUrl}
              alt="Delivery photo"
              style={imageStyle}
            />
          </div>
        )}

        {error && (
          <div
            style={{
              color: '#dc3545',
              marginBottom: '15px',
              padding: '10px',
              backgroundColor: '#f8d7da',
              borderRadius: '4px',
            }}
          >
            {error}
          </div>
        )}

        <div style={buttonsStyle}>
          {order.status === 'DELIVERED' && (
            <>
              <button
                style={rejectButtonStyle}
                onClick={handleReject}
                disabled={loading}
              >
                {loading ? 'Rejecting...' : 'Reject'}
              </button>
              <button
                style={approveButtonStyle}
                onClick={handleApprove}
                disabled={loading}
              >
                {loading ? 'Approving...' : 'Approve'}
              </button>
            </>
          )}
          <button
            style={closeButtonModalStyle}
            onClick={onClose}
            disabled={loading}
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}

function getStatusColor(status) {
  switch (status) {
    case 'OPEN':
      return '#ffc107';
    case 'ASSIGNED':
      return '#17a2b8';
    case 'DELIVERED':
      return '#28a745';
    case 'APPROVED':
      return '#20c997';
    case 'REJECTED':
      return '#dc3545';
    default:
      return '#6c757d';
  }
}

export default OrderDetailsModal;
