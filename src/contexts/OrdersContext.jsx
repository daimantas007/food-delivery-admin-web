import { createContext, useContext, useState, useEffect } from 'react';
import {
  collection,
  onSnapshot,
  addDoc,
  updateDoc,
  deleteDoc,
  doc,
  serverTimestamp,
  query,
} from 'firebase/firestore';
import { db } from '../firebase/firebaseConfig';

const OrdersContext = createContext();

export function OrdersProvider({ children }) {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const unsubscribe = onSnapshot(
      collection(db, 'orders'),
      (snapshot) => {
        const ordersList = snapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        }));
        setOrders(ordersList);
        setLoading(false);
      },
      (err) => {
        console.error('Klaida nuimant užsakymus:', err);
        setError(err.message);
        setLoading(false);
      }
    );

    return unsubscribe;
  }, []);

  const createOrder = async (data) => {
    try {
      setError(null);
      const orderData = {
        // Klijento info
        customerName: data.customerName,
        customerPhone: data.customerPhone,
        deliveryAddress: data.deliveryAddress,
        deliveryCity: data.deliveryCity,
        
        // Restorano info
        restaurantName: data.restaurantName,
        restaurantPhone: data.restaurantPhone,
        pickupAddress: data.pickupAddress,
        
        // Prekės
        items: data.items,
        
        // Sumos
        subtotal: data.subtotal,
        deliveryFee: data.deliveryFee,
        totalPrice: data.totalPrice,
        
        // Nustatymai
        notes: data.notes,
        estimatedDeliveryTime: data.estimatedDeliveryTime,
        
        // Status ir timestamps
        status: 'OPEN',
        assignedCourierId: null,
        assignedCourierName: null,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      };

      const docRef = await addDoc(collection(db, 'orders'), orderData);
      return docRef.id;
    } catch (err) {
      console.error('Klaida kuriant užsakymą:', err);
      setError(err.message);
      throw err;
    }
  };

  const updateOrder = async (orderId, data) => {
    try {
      setError(null);
      const orderRef = doc(db, 'orders', orderId);
      await updateDoc(orderRef, {
        ...data,
        updatedAt: serverTimestamp(),
      });
    } catch (err) {
      console.error('Klaida atnaujinant užsakymą:', err);
      setError(err.message);
      throw err;
    }
  };

  const deleteOrder = async (orderId) => {
    try {
      setError(null);
      await deleteDoc(doc(db, 'orders', orderId));
    } catch (err) {
      console.error('Klaida ištrinant užsakymą:', err);
      setError(err.message);
      throw err;
    }
  };

  const approveOrder = async (orderId) => {
    try {
      setError(null);
      const orderRef = doc(db, 'orders', orderId);
      await updateDoc(orderRef, {
        status: 'APPROVED',
        approvedAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    } catch (err) {
      console.error('Klaida patvirtinant užsakymą:', err);
      setError(err.message);
      throw err;
    }
  };

  const rejectOrder = async (orderId) => {
    try {
      setError(null);
      const orderRef = doc(db, 'orders', orderId);
      await updateDoc(orderRef, {
        status: 'REJECTED',
        updatedAt: serverTimestamp(),
      });
    } catch (err) {
      console.error('Klaida atmetant užsakymą:', err);
      setError(err.message);
      throw err;
    }
  };

  const value = {
    orders,
    loading,
    error,
    createOrder,
    updateOrder,
    deleteOrder,
    approveOrder,
    rejectOrder,
  };

  return <OrdersContext.Provider value={value}>{children}</OrdersContext.Provider>;
}

export function useOrders() {
  const context = useContext(OrdersContext);
  if (!context) {
    throw new Error('useOrders turi būti naudojamas OrdersProvider viduje');
  }
  return context;
}
