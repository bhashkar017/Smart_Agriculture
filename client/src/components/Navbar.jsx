import React from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';

const Navbar = () => {
    const navigate = useNavigate();
    const location = useLocation();

    // Simple check: Read from localStorage
    // Note: In a real app, use Context API for reactive updates. 
    // Here we rely on the fact that login/logout causes navigation/re-renders.
    const user = JSON.parse(localStorage.getItem('userInfo'));

    const handleLogout = () => {
        localStorage.removeItem('userInfo');
        navigate('/login');
    };

    return (
        <nav style={{ backgroundColor: 'var(--primary-color)', padding: '1rem', color: 'white', position: 'relative', zIndex: 10 }}>
            <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <h1 style={{ margin: 0, fontSize: '1.8rem', fontWeight: 'bold', textShadow: '2px 2px 4px rgba(0,0,0,0.3)' }}>
                    <Link to="/" style={{ color: 'white', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '10px' }}>
                        <span style={{ fontSize: '2rem' }}>🌾</span> Kishan Sahayata Kendra
                    </Link>
                </h1>
                <div>
                    {user ? (
                        <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                            <span style={{ fontWeight: '500' }}>Welcome, {user.name}</span>
                            <button onClick={handleLogout} className="btn" style={{ backgroundColor: 'white', color: 'var(--primary-color)', padding: '5px 15px' }}>Logout</button>
                        </div>
                    ) : (
                        location.pathname !== '/login' && (
                            <Link to="/login" className="btn" style={{ backgroundColor: 'white', color: 'var(--primary-color)', textDecoration: 'none' }}>Login</Link>
                        )
                    )}
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
