import React, { useState } from 'react';
import { useOrders } from '../contexts/OrdersContext';

function OrderForm({ onOrderCreated, editingOrder }) {
  const { createOrder, updateOrder } = useOrders();
  
  const [formData, setFormData] = useState(editingOrder || {
    customerName: '',
    customerPhone: '',
    deliveryAddress: '',
    deliveryCity: '',
    restaurantName: '',
    restaurantPhone: '',
    pickupAddress: '',
    subtotal: 0,
    deliveryFee: 0,
    notes: '',
    estimatedDeliveryTime: 45,
    items: [],
  });

  const [itemForm, setItemForm] = useState({
    name: '',
    quantity: 1,
    price: 0,
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleFieldChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleAddItem = () => {
    if (!itemForm.name.trim() || !itemForm.price) {
      setError('Please fill in item name and price');
      return;
    }

    const newItem = {
      id: `item-${Date.now()}`,
      name: itemForm.name,
      quantity: parseInt(itemForm.quantity) || 1,
      price: parseFloat(itemForm.price) || 0,
    };

    setFormData(prev => ({
      ...prev,
      items: [...(prev.items || []), newItem],
    }));

    setItemForm({ name: '', quantity: 1, price: 0 });
    setError('');
  };

  const handleRemoveItem = (itemId) => {
    setFormData(prev => ({
      ...prev,
      items: prev.items.filter(item => item.id !== itemId),
    }));
  };

  const calculateTotals = () => {
    const subtotal = (formData.items || []).reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const deliveryFee = parseFloat(formData.deliveryFee) || 0;
    const totalPrice = subtotal + deliveryFee;
    return { subtotal, deliveryFee, totalPrice };
  };

  const { subtotal, deliveryFee, totalPrice } = calculateTotals();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const requiredFields = ['customerName', 'customerPhone', 'deliveryAddress', 'deliveryCity', 'restaurantName', 'restaurantPhone', 'pickupAddress'];
      
      for (const field of requiredFields) {
        if (!formData[field].trim()) {
          throw new Error(`Prašome užpildyti ${field} lauką`);
        }
      }

      if (!formData.items || formData.items.length === 0) {
        throw new Error('Please add at least one item');
      }

      const orderData = {
        customerName: formData.customerName.trim(),
        customerPhone: formData.customerPhone.trim(),
        deliveryAddress: formData.deliveryAddress.trim(),
        deliveryCity: formData.deliveryCity.trim(),
        restaurantName: formData.restaurantName.trim(),
        restaurantPhone: formData.restaurantPhone.trim(),
        pickupAddress: formData.pickupAddress.trim(),
        items: formData.items,
        subtotal,
        deliveryFee,
        totalPrice,
        notes: formData.notes.trim(),
        estimatedDeliveryTime: parseInt(formData.estimatedDeliveryTime) || 45,
      };

      if (editingOrder) {
        await updateOrder(editingOrder.id, orderData);
      } else {
        await createOrder(orderData);
      }

      setFormData({
        customerName: '',
        customerPhone: '',
        deliveryAddress: '',
        deliveryCity: '',
        restaurantName: '',
        restaurantPhone: '',
        pickupAddress: '',
        subtotal: 0,
        deliveryFee: 0,
        notes: '',
        estimatedDeliveryTime: 45,
        items: [],
      });
      
      onOrderCreated?.();
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const formStyle = {
    padding: '20px',
    border: '1px solid #ddd',
    borderRadius: '8px',
    backgroundColor: '#f9f9f9',
    maxWidth: '800px',
    margin: '20px auto',
  };

  const sectionStyle = {
    marginBottom: '25px',
    paddingBottom: '20px',
    borderBottom: '1px solid #ddd',
  };

  const sectionTitleStyle = {
    fontSize: '1.1rem',
    fontWeight: '700',
    color: '#333',
    marginBottom: '15px',
  };

  const rowStyle = {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: '15px',
    marginBottom: '15px',
  };

  const labelStyle = {
    display: 'block',
    fontWeight: '600',
    color: '#333',
    fontSize: '0.95rem',
    marginBottom: '5px',
  };

  const inputStyle = {
    width: '100%',
    padding: '10px',
    border: '1px solid #ddd',
    borderRadius: '4px',
    fontSize: '1rem',
    boxSizing: 'border-box',
  };

  const buttonStyle = {
    width: '100%',
    padding: '10px',
    backgroundColor: '#007bff',
    color: 'white',
    border: 'none',
    borderRadius: '4px',
    fontSize: '1rem',
    cursor: loading ? 'not-allowed' : 'pointer',
    opacity: loading ? 0.7 : 1,
    fontWeight: '600',
  };

  const addItemButtonStyle = {
    padding: '8px 16px',
    backgroundColor: '#28a745',
    color: 'white',
    border: 'none',
    borderRadius: '4px',
    cursor: 'pointer',
    fontSize: '0.9rem',
    fontWeight: '600',
  };

  const itemsListStyle = {
    marginTop: '15px',
  };

  const itemStyle = {
    backgroundColor: 'white',
    padding: '12px',
    borderRadius: '4px',
    marginBottom: '10px',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    border: '1px solid #eee',
  };

  const removeButtonStyle = {
    padding: '5px 10px',
    backgroundColor: '#dc3545',
    color: 'white',
    border: 'none',
    borderRadius: '4px',
    cursor: 'pointer',
    fontSize: '0.85rem',
  };

  const totalsStyle = {
    backgroundColor: 'white',
    padding: '15px',
    borderRadius: '4px',
    marginTop: '15px',
    border: '1px solid #ddd',
  };

  const totalRowStyle = {
    display: 'flex',
    justifyContent: 'space-between',
    marginBottom: '8px',
    fontSize: '0.95rem',
  };

  const totalPriceStyle = {
    ...totalRowStyle,
    fontSize: '1.2rem',
    fontWeight: '700',
    color: '#007bff',
    borderTop: '1px solid #ddd',
    paddingTop: '10px',
    marginTop: '10px',
  };

  const errorStyle = {
    color: '#dc3545',
    marginTop: '10px',
    fontSize: '0.9rem',
    backgroundColor: '#f8d7da',
    padding: '10px',
    borderRadius: '4px',
  };

  return (
    <form style={formStyle} onSubmit={handleSubmit}>
      <h2>{editingOrder ? 'Edit Order' : 'Create New Order'}</h2>

      {/* Customer Info */}
      <div style={sectionStyle}>
        <div style={sectionTitleStyle}>Customer Information</div>
        
        <div style={rowStyle}>
          <div>
            <label style={labelStyle}>Customer Name *</label>
            <input
              style={inputStyle}
              type="text"
              value={formData.customerName}
              onChange={(e) => handleFieldChange('customerName', e.target.value)}
              placeholder="Jonas Petrauskas"
              disabled={loading}
            />
          </div>
          <div>
            <label style={labelStyle}>Customer Phone *</label>
            <input
              style={inputStyle}
              type="tel"
              value={formData.customerPhone}
              onChange={(e) => handleFieldChange('customerPhone', e.target.value)}
              placeholder="+370612345678"
              disabled={loading}
            />
          </div>
        </div>

        <div style={rowStyle}>
          <div>
            <label style={labelStyle}>Delivery Address *</label>
            <input
              style={inputStyle}
              type="text"
              value={formData.deliveryAddress}
              onChange={(e) => handleFieldChange('deliveryAddress', e.target.value)}
              placeholder="Gedimino pr. 1, Vilnius"
              disabled={loading}
            />
          </div>
          <div>
            <label style={labelStyle}>Delivery City *</label>
            <input
              style={inputStyle}
              type="text"
              value={formData.deliveryCity}
              onChange={(e) => handleFieldChange('deliveryCity', e.target.value)}
              placeholder="Vilnius"
              disabled={loading}
            />
          </div>
        </div>
      </div>

      {/* Restaurant Info */}
      <div style={sectionStyle}>
        <div style={sectionTitleStyle}>Restaurant Information</div>
        
        <div style={rowStyle}>
          <div>
            <label style={labelStyle}>Restaurant Name *</label>
            <input
              style={inputStyle}
              type="text"
              value={formData.restaurantName}
              onChange={(e) => handleFieldChange('restaurantName', e.target.value)}
              placeholder="Pizza Palace"
              disabled={loading}
            />
          </div>
          <div>
            <label style={labelStyle}>Restaurant Phone *</label>
            <input
              style={inputStyle}
              type="tel"
              value={formData.restaurantPhone}
              onChange={(e) => handleFieldChange('restaurantPhone', e.target.value)}
              placeholder="+370537654321"
              disabled={loading}
            />
          </div>
        </div>

        <div>
          <label style={labelStyle}>Pickup Address (Restaurant) *</label>
          <input
            style={inputStyle}
            type="text"
            value={formData.pickupAddress}
            onChange={(e) => handleFieldChange('pickupAddress', e.target.value)}
            placeholder="Didzioji g. 5, Vilnius"
            disabled={loading}
          />
        </div>
      </div>

      {/* Order Items */}
      <div style={sectionStyle}>
        <div style={sectionTitleStyle}>Order Items</div>
        
        <div style={rowStyle}>
          <div>
            <label style={labelStyle}>Item Name</label>
            <input
              style={inputStyle}
              type="text"
              value={itemForm.name}
              onChange={(e) => setItemForm({ ...itemForm, name: e.target.value })}
              placeholder="Pica margarita"
              disabled={loading}
            />
          </div>
          <div>
            <label style={labelStyle}>Quantity</label>
            <input
              style={inputStyle}
              type="number"
              value={itemForm.quantity}
              onChange={(e) => setItemForm({ ...itemForm, quantity: e.target.value })}
              min="1"
              disabled={loading}
            />
          </div>
        </div>

        <div style={rowStyle}>
          <div>
            <label style={labelStyle}>Price (€)</label>
            <input
              style={inputStyle}
              type="number"
              value={itemForm.price}
              onChange={(e) => setItemForm({ ...itemForm, price: e.target.value })}
              placeholder="12.50"
              step="0.01"
              min="0"
              disabled={loading}
            />
          </div>
          <div style={{ display: 'flex', alignItems: 'flex-end' }}>
            <button
              type="button"
              style={addItemButtonStyle}
              onClick={handleAddItem}
              disabled={loading}
            >
              + Add Item
            </button>
          </div>
        </div>

        {/* Items List */}
        {formData.items && formData.items.length > 0 && (
          <div style={itemsListStyle}>
            {formData.items.map(item => (
              <div key={item.id} style={itemStyle}>
                <div>
                  <strong>{item.name}</strong> × {item.quantity} = €{(item.price * item.quantity).toFixed(2)}
                </div>
                <button
                  type="button"
                  style={removeButtonStyle}
                  onClick={() => handleRemoveItem(item.id)}
                  disabled={loading}
                >
                  Delete
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Totals and Settings */}
      <div style={sectionStyle}>
        <div style={sectionTitleStyle}>Totals and Settings</div>
        
        <div style={rowStyle}>
          <div>
            <label style={labelStyle}>Delivery Fee (€)</label>
            <input
              style={inputStyle}
              type="number"
              value={formData.deliveryFee}
              onChange={(e) => handleFieldChange('deliveryFee', e.target.value)}
              placeholder="3.00"
              step="0.01"
              min="0"
              disabled={loading}
            />
          </div>
          <div>
            <label style={labelStyle}>Estimated Delivery Time (min)</label>
            <input
              style={inputStyle}
              type="number"
              value={formData.estimatedDeliveryTime}
              onChange={(e) => handleFieldChange('estimatedDeliveryTime', e.target.value)}
              placeholder="45"
              min="5"
              disabled={loading}
            />
          </div>
        </div>

        {/* Totals */}
        <div style={totalsStyle}>
          <div style={totalRowStyle}>
            <span>Subtotal:</span>
            <span>€{subtotal.toFixed(2)}</span>
          </div>
          <div style={totalRowStyle}>
            <span>Delivery Fee:</span>
            <span>€{deliveryFee.toFixed(2)}</span>
          </div>
          <div style={totalPriceStyle}>
            <span>TOTAL:</span>
            <span>€{totalPrice.toFixed(2)}</span>
          </div>
        </div>
      </div>

      <button style={buttonStyle} type="submit" disabled={loading}>
        {loading ? 'Saving...' : editingOrder ? 'Update' : 'Create'}
      </button>

      {error && <div style={errorStyle}>{error}</div>}
    </form>
  );
}

export default OrderForm;
