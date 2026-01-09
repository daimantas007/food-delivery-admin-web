import React from 'react';

function OrderCard({
  order,
  onEdit,
  onDelete,
  onDetails,
}) {
  const rawCourier =
    order.assignedCourierName ||
    order.courierFullName ||
    order.courierName ||
    order.courier ||
    (order.assignedCourier && order.assignedCourier.name);

  const isPlaceholderCourier = rawCourier && rawCourier.toLowerCase() === 'courier';

  // If we get placeholder "courier" – show neutral message
  const courierName = isPlaceholderCourier ? 'Courier unassigned' : rawCourier;
  const cardStyle = {
    border: '1px solid #ddd',
    borderRadius: '8px',
    padding: '15px',
    marginBottom: '15px',
    backgroundColor: '#fff',
    boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
  };

  const headerStyle = {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '10px',
  };

  const titleStyle = {
    fontSize: '1.2rem',
    fontWeight: '600',
    color: '#333',
    margin: 0,
  };

  const statusStyle = {
    padding: '5px 10px',
    borderRadius: '4px',
    fontSize: '0.85rem',
    fontWeight: '600',
    color: 'white',
    backgroundColor: getStatusColor(order.status),
  };

  const infoStyle = {
    color: '#666',
    fontSize: '0.95rem',
    marginBottom: '8px',
  };

  const buttonsStyle = {
    display: 'flex',
    gap: '10px',
    marginTop: '12px',
    flexWrap: 'wrap',
  };

  const buttonStyle = {
    padding: '8px 12px',
    border: 'none',
    borderRadius: '4px',
    cursor: 'pointer',
    fontSize: '0.9rem',
    fontWeight: '500',
  };

  const primaryButtonStyle = {
    ...buttonStyle,
    backgroundColor: '#007bff',
    color: 'white',
  };

  const dangerButtonStyle = {
    ...buttonStyle,
    backgroundColor: '#dc3545',
    color: 'white',
  };

  const infoButtonStyle = {
    ...buttonStyle,
    backgroundColor: '#17a2b8',
    color: 'white',
  };

  return (
    <div style={cardStyle}>
      <div style={headerStyle}>
        <h3 style={titleStyle}>{order.restaurantName}</h3>
        <span style={statusStyle}>{order.status}</span>
      </div>

      <div style={infoStyle}>
        <strong>Customer Name:</strong> {order.customerName}
      </div>
      <div style={infoStyle}>
        <strong>Customer Phone:</strong> {order.customerPhone}
      </div>
      <div style={infoStyle}>
        <strong>Delivery Address:</strong> {order.deliveryAddress}, {order.deliveryCity}
      </div>
      <div style={infoStyle}>
        <strong>Total:</strong> €{order.totalPrice?.toFixed(2) || '0.00'}
      </div>

      {courierName && (
        <div style={infoStyle}>
          <strong>Courier:</strong> {courierName}
        </div>
      )}

      <div style={buttonsStyle}>
        <button
          style={primaryButtonStyle}
          onClick={() => onEdit(order)}
        >
          Edit
        </button>
        <button
          style={infoButtonStyle}
          onClick={() => onDetails(order)}
        >
          Details
        </button>
        <button
          style={dangerButtonStyle}
          onClick={() => {
            if (window.confirm('Are you sure you want to delete this order?')) {
              onDelete(order.id);
            }
          }}
        >
          Delete
        </button>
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

export default OrderCard;
