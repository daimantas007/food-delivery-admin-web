import { createContext, useContext, useState, useEffect } from 'react';
import { signInWithEmailAndPassword, signOut, onAuthStateChanged } from 'firebase/auth';
import { doc, getDoc } from 'firebase/firestore';
import { auth, db } from '../firebase/firebaseConfig';

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [userDoc, setUserDoc] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let isMounted = true;
    
    const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
      try {
        if (!isMounted) return;
        
        if (currentUser) {
          setUser(currentUser);
          // Nuimti user dokumentą iš Firestore
          const userDocRef = doc(db, 'users', currentUser.uid);
          const userDocSnap = await getDoc(userDocRef);
          
          if (userDocSnap.exists()) {
            setUserDoc(userDocSnap.data());
          } else {
            // Jei dokumentas neegzistuoja
            setUserDoc(null);
            setError('Vartotojo dokumentas nerastas');
          }
        } else {
          setUser(null);
          setUserDoc(null);
        }
      } catch (err) {
        console.error('Klaida nuimant user dokumentą:', err);
        if (isMounted) {
          setError(err.message);
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    });

    return () => {
      isMounted = false;
      unsubscribe();
    };
  }, []);

  const login = async (email, password) => {
    try {
      setError(null);
      setLoading(true);
      const userCredential = await signInWithEmailAndPassword(auth, email, password);
      
      // Nuimti user dokumentą iš Firestore
      const userDocRef = doc(db, 'users', userCredential.user.uid);
      const userDocSnap = await getDoc(userDocRef);
      
      if (userDocSnap.exists()) {
        const userData = userDocSnap.data();
        // Patikrinti ar vartotojas yra admin
        if (userData.role !== 'admin') {
          await signOut(auth);
          setUser(null);
          setUserDoc(null);
          setError('Jūs neturite administratoriaus prieigos');
          throw new Error('Jūs neturite administratoriaus prieigos');
        }
        setUserDoc(userData);
      } else {
        await signOut(auth);
        setUser(null);
        setError('Vartotojo dokumentas nerastas');
        throw new Error('Vartotojo dokumentas nerastas');
      }
      
      return userCredential.user;
    } catch (err) {
      console.error('Klaida prisijungiant:', err);
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const logout = async () => {
    try {
      setError(null);
      await signOut(auth);
      setUser(null);
      setUserDoc(null);
    } catch (err) {
      console.error('Klaida atsijungiant:', err);
      setError(err.message);
      throw err;
    }
  };

  const value = {
    user,
    userDoc,
    loading,
    error,
    login,
    logout,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth turi būti naudojamas AuthProvider viduje');
  }
  return context;
}
