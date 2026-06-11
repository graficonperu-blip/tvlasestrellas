import React, { useState, useEffect } from 'react';
import { HashRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import Sidebar from './components/Sidebar';
import Home from './pages/Home';
import VideoDetails from './pages/VideoDetails';
import Login from './pages/Login';
import Register from './pages/Register';
import Profile from './pages/Profile';
import Settings from './pages/Settings';
import Premium from './pages/Premium';
import Admin from './pages/Admin';
import { auth, db } from './firebase';
import { onAuthStateChanged, signOut } from 'firebase/auth';
import { doc, getDoc, setDoc, onSnapshot } from 'firebase/firestore';

function App() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [user, setUser] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(true);
  const [splashDone, setSplashDone] = useState(false);

  // Timer de 3 segundos para el splash screen
  useEffect(() => {
    const timer = setTimeout(() => {
      setSplashDone(true);
    }, 3000);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const unsubscribeAuth = onAuthStateChanged(auth, async (currentUser) => {
      if (currentUser) {
        // Referencia al documento del usuario en Firestore
        const userDocRef = doc(db, "users", currentUser.uid);
        
        // Listener en tiempo real para cambios en el perfil del usuario
        const unsubscribeDoc = onSnapshot(userDocRef, async (docSnap) => {
          if (docSnap.exists()) {
            const userData = docSnap.data();
            setUser({
              ...currentUser,
              ...userData // Combina datos de Auth con datos de Firestore (role, isPremium, etc)
            });
          } else {
            // Si el documento no existe (nuevo usuario), lo creamos
            const newData = {
              uid: currentUser.uid,
              email: currentUser.email,
              displayName: currentUser.displayName || 'Usuario',
              photoURL: currentUser.photoURL || '',
              role: 'standard',
              isPremium: false,
              createdAt: new Date().toISOString()
            };
            await setDoc(userDocRef, newData);
            setUser({ ...currentUser, ...newData });
          }
          setLoading(false);
        });

        return () => unsubscribeDoc();
      } else {
        setUser(null);
        setLoading(false);
      }
    });

    return () => unsubscribeAuth();
  }, []);

  const handleLogout = async () => {
    try {
      await signOut(auth);
    } catch (error) {
      console.error("Error al salir:", error);
    }
  };

  const handleLogin = (userData) => { /* Firebase maneja el login internamente, Navigate reaccionará al estado 'user' */ };

  const toggleSidebar = () => {
    setIsSidebarOpen(prev => !prev);
  };

  if (loading || !splashDone) {
    return (
      <div className="splash-container">
        <img src="/splash_logo.png" alt="TV LAS ESTRELLAS" className="splash-logo" />
      </div>
    );
  }


  return (
    <Router>
      <div className="app-container">
        <Navbar 
          toggleSidebar={toggleSidebar} 
          user={user} 
          onLogout={handleLogout} 
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
        />
        
        <div className="main-layout">
          {/* Mobile Overlay */}
          <div 
             className={`sidebar-overlay ${isSidebarOpen ? 'open' : ''}`} 
             onClick={() => setIsSidebarOpen(false)}
          ></div>
          
          <Sidebar isOpen={isSidebarOpen} closeSidebar={() => setIsSidebarOpen(false)} />
          
          <div className="content-area" id="content-scroll">
            <Routes>
              <Route path="/" element={<Home searchQuery={searchQuery} />} />
              <Route path="/country/:regionId" element={<Home searchQuery={searchQuery} />} />
              <Route path="/video/:id" element={<VideoDetails />} />
              <Route path="/login" element={!user ? <Login onLogin={handleLogin} /> : <Navigate to="/" />} />
              <Route path="/register" element={!user ? <Register onRegister={handleLogin} /> : <Navigate to="/" />} />
              <Route path="/profile" element={<Profile user={user} />} />
              <Route path="/settings" element={<Settings user={user} />} />
              <Route path="/premium" element={<Premium user={user} />} />
              <Route path="/admin" element={user?.role === 'admin' ? <Admin user={user} /> : <Navigate to="/" />} />
            </Routes>
          </div>
        </div>
      </div>
    </Router>
  );
}

export default App;
