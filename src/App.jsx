import { Routes, Route } from 'react-router-dom';
import { useAuth } from './contexts/AuthContext';
import LoginPage from './pages/LoginPage';
import OrdersPage from './pages/OrdersPage';
import Loading from './components/Loading';

function AppContent() {
  const { user, userDoc, loading, error } = useAuth();

  console.log('AppContent render:', { user: !!user, userDoc: !!userDoc, loading, error });

  if (loading) {
    console.log('Rodau Loading...');
    return <Loading />;
  }

  // Jei yra error
  if (error && !user) {
    console.log('Rodau error:', error);
    return (
      <div
        style={{
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          minHeight: '100vh',
          fontSize: '1.2rem',
          color: '#dc3545',
          fontFamily: 'Arial, sans-serif',
          backgroundColor: '#f5f5f5',
        }}
      >
        <div style={{ textAlign: 'center' }}>
          <h2>Klaida</h2>
          <p>{error}</p>
        </div>
      </div>
    );
  }

  // Jei nėra prisijungto vartotojo - rodyti login puslapi
  if (!user) {
    console.log('Rodau LoginPage - nėra user');
    return <LoginPage />;
  }

  // Patikrinti ar vartotojas yra admin
  if (!userDoc || userDoc.role !== 'admin') {
    console.log('Rodau Access denied - ne admin. userDoc:', userDoc);
    return (
      <div
        style={{
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          minHeight: '100vh',
          fontSize: '1.2rem',
          color: '#dc3545',
          fontFamily: 'Arial, sans-serif',
          backgroundColor: '#f5f5f5',
        }}
      >
        <div style={{ textAlign: 'center' }}>
          <h2>Prieiga uždrausta</h2>
          <p>Jūs neturite administratoriaus prieigos teisių.</p>
          <button
            onClick={() => {
              window.location.href = '/';
            }}
            style={{
              padding: '10px 20px',
              backgroundColor: '#007bff',
              color: 'white',
              border: 'none',
              borderRadius: '4px',
              cursor: 'pointer',
              fontSize: '1rem',
            }}
          >
            Grįžti
          </button>
        </div>
      </div>
    );
  }

  // Jei vartotojas admin - rodyti OrdersPage
  console.log('Rodau OrdersPage');
  return <OrdersPage />;
}

function App() {
  console.log('App mounting...');
  return (
    <Routes>
      <Route path="*" element={<AppContent />} />
    </Routes>
  );
}

export default App;
