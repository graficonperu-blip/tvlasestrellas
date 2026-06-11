import React, { useState, useEffect } from 'react';
import { db } from '../firebase';
import { collection, getDocs, doc, updateDoc, query, orderBy } from 'firebase/firestore';
import { Users, ShieldCheck, UserCheck, UserX, Search, RefreshCw, Crown } from 'lucide-react';

const Admin = ({ user }) => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [updatingId, setUpdatingId] = useState(null);

  const fetchUsers = async () => {
    setLoading(true);
    try {
      const q = query(collection(db, "users"), orderBy("createdAt", "desc"));
      const querySnapshot = await getDocs(q);
      const usersList = querySnapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));
      setUsers(usersList);
    } catch (error) {
      console.error("Error fetching users:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const togglePremium = async (userId, currentStatus) => {
    setUpdatingId(userId);
    try {
      const userRef = doc(db, "users", userId);
      await updateDoc(userRef, {
        isPremium: !currentStatus,
        role: !currentStatus ? 'premium' : 'standard'
      });
      // Actualizamos la lista local
      setUsers(users.map(u => u.id === userId ? { ...u, isPremium: !currentStatus, role: !currentStatus ? 'premium' : 'standard' } : u));
    } catch (error) {
      alert("Error al actualizar usuario");
    } finally {
      setUpdatingId(null);
    }
  };

  const filteredUsers = users.filter(u => 
    u.email?.toLowerCase().includes(searchTerm.toLowerCase()) || 
    u.displayName?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="admin-container" style={{ padding: '32px', maxWidth: '1200px', margin: '0 auto' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '32px' }}>
        <div>
          <h1 style={{ fontSize: '28px', fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: '12px' }}>
            <ShieldCheck size={32} color="#3ea6ff" /> Gestión de Usuarios
          </h1>
          <p style={{ color: 'var(--text-secondary)', marginTop: '4px' }}>Controla quién tiene acceso Premium a TV LAS ESTRELLAS Live</p>
        </div>
        <button 
          onClick={fetchUsers} 
          disabled={loading}
          className="icon-button" 
          style={{ backgroundColor: 'var(--bg-secondary)', padding: '10px 20px', borderRadius: '8px', display: 'flex', alignItems: 'center', gap: '8px' }}
        >
          <RefreshCw size={18} className={loading ? 'spin' : ''} /> Actualizar lista
        </button>
      </div>

      <div style={{ position: 'relative', marginBottom: '24px' }}>
        <Search size={20} style={{ position: 'absolute', left: '16px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-secondary)' }} />
        <input 
          type="text" 
          placeholder="Buscar por nombre o correo..." 
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          style={{ 
            width: '100%', 
            padding: '14px 14px 14px 48px', 
            borderRadius: '12px', 
            border: '1px solid var(--divider-color)', 
            backgroundColor: 'var(--bg-secondary)',
            color: '#fff',
            fontSize: '16px'
          }}
        />
      </div>

      <div style={{ backgroundColor: 'var(--bg-secondary)', borderRadius: '16px', border: '1px solid var(--divider-color)', overflow: 'hidden' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
          <thead>
            <tr style={{ borderBottom: '1px solid var(--divider-color)', backgroundColor: 'rgba(255,255,255,0.02)' }}>
              <th style={{ padding: '16px 24px', color: 'var(--text-secondary)', fontWeight: '600' }}>Usuario</th>
              <th style={{ padding: '16px 24px', color: 'var(--text-secondary)', fontWeight: '600' }}>Correo</th>
              <th style={{ padding: '16px 24px', color: 'var(--text-secondary)', fontWeight: '600' }}>Estado</th>
              <th style={{ padding: '16px 24px', color: 'var(--text-secondary)', fontWeight: '600', textAlign: 'right' }}>Acción</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr><td colSpan="4" style={{ padding: '40px', textAlign: 'center', color: 'var(--text-secondary)' }}>Cargando usuarios...</td></tr>
            ) : filteredUsers.length === 0 ? (
              <tr><td colSpan="4" style={{ padding: '40px', textAlign: 'center', color: 'var(--text-secondary)' }}>No se encontraron usuarios.</td></tr>
            ) : filteredUsers.map((u) => (
              <tr key={u.id} style={{ borderBottom: '1px solid var(--divider-color)', transition: 'background 0.2s' }}>
                <td style={{ padding: '16px 24px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <div style={{ width: '32px', height: '32px', borderRadius: '50%', backgroundColor: '#3ea6ff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold' }}>
                      {u.displayName?.[0] || 'U'}
                    </div>
                    <span style={{ fontWeight: '500' }}>{u.displayName}</span>
                  </div>
                </td>
                <td style={{ padding: '16px 24px', color: 'var(--text-secondary)' }}>{u.email}</td>
                <td style={{ padding: '16px 24px' }}>
                  {u.isPremium ? (
                    <span style={{ backgroundColor: 'rgba(241, 196, 15, 0.1)', color: '#f1c40f', padding: '4px 12px', borderRadius: '20px', fontSize: '12px', fontWeight: 'bold', display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                      <Crown size={12} fill="#f1c40f" /> PREMIUM
                    </span>
                  ) : (
                    <span style={{ backgroundColor: 'rgba(255,255,255,0.05)', color: 'var(--text-secondary)', padding: '4px 12px', borderRadius: '20px', fontSize: '12px' }}>
                      ESTÁNDAR
                    </span>
                  )}
                </td>
                <td style={{ padding: '16px 24px', textAlign: 'right' }}>
                  <button 
                    disabled={updatingId === u.id || u.role === 'admin'}
                    onClick={() => togglePremium(u.id, u.isPremium)}
                    style={{ 
                      padding: '8px 16px', 
                      borderRadius: '8px', 
                      border: 'none',
                      backgroundColor: u.isPremium ? 'rgba(231, 76, 60, 0.1)' : '#f1c40f',
                      color: u.isPremium ? '#e74c3c' : '#000',
                      fontSize: '13px',
                      fontWeight: 'bold',
                      cursor: u.role === 'admin' ? 'not-allowed' : 'pointer',
                      opacity: u.role === 'admin' ? 0.5 : 1
                    }}
                  >
                    {updatingId === u.id ? '...' : u.isPremium ? 'Quitar Premium' : 'Activar Premium'}
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Admin;
