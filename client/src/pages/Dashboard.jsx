import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

const Dashboard = () => {
    const navigate = useNavigate();
    const [user, setUser] = useState(null);

    useEffect(() => {
        const userInfo = localStorage.getItem('userInfo');
        if (userInfo) {
            setUser(JSON.parse(userInfo));
        } else {
            navigate('/login');
        }
    }, [navigate]);

    if (!user) return <div>Loading...</div>;

    return (
        <div className="container animate-fade-in" style={{ paddingTop: '20px' }}>
            <h2 style={{ color: '#2c3e50', fontWeight: 'bold', textShadow: '2px 2px 4px rgba(255,255,255,0.8)' }}>Dashboard</h2>
            <div className="card">
                <h3 style={{ color: '#333' }}>Welcome, {user.name} ({user.role})</h3>
                <p style={{ color: '#444', fontWeight: 'bold' }}>Location: {user.location}</p>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '20px', marginTop: '20px' }}>

                    {user.role === 'farmer' && (
                        <>
                            <div className="card" style={{ backgroundColor: 'rgba(255, 255, 255, 0.95)', cursor: 'pointer', border: '1px solid #ccc' }} onClick={() => navigate('/fertilizer-planner')}>
                                <h4 style={{ color: '#2e7d32' }}>🌱 Crop Nutrition</h4>
                                <p style={{ color: '#333' }}>Generate new plan</p>
                            </div>
                            <div className="card" style={{ backgroundColor: 'rgba(255, 255, 255, 0.95)', cursor: 'pointer', border: '1px solid #ccc' }} onClick={() => navigate('/housing-scheme')}>
                                <h4 style={{ color: '#d84315' }}>🏠 Pradhan Mantri Awas Yojna</h4>
                                <p style={{ color: '#333' }}>Check status</p>
                            </div>
                            <div className="card" style={{ backgroundColor: 'rgba(255, 255, 255, 0.95)', cursor: 'pointer', border: '1px solid #ccc' }} onClick={() => navigate('/land-management')}>
                                <h4 style={{ color: '#1565c0' }}>🗺️ Land Records</h4>
                                <p style={{ color: '#333' }}>View land parcel</p>
                            </div>
                        </>
                    )}

                    {user.role === 'officer' && (
                        <>
                            <div className="card" style={{ backgroundColor: 'rgba(255, 255, 255, 0.95)', cursor: 'pointer', border: '1px solid #ccc' }} onClick={() => navigate('/farmer-records')}>
                                <h4 style={{ color: '#2e7d32' }}>👥 Farmer Database</h4>
                                <p style={{ color: '#333' }}>View & Manage</p>
                            </div>
                            <div className="card" style={{ backgroundColor: 'rgba(255, 255, 255, 0.95)', cursor: 'pointer', border: '1px solid #ccc' }} onClick={() => navigate('/housing-scheme')}>
                                <h4 style={{ color: '#d84315' }}>🏠 Awas Yojna Approvals</h4>
                                <p style={{ color: '#333' }}>Pending actions</p>
                            </div>
                            <div className="card" style={{ backgroundColor: 'rgba(255, 255, 255, 0.95)', cursor: 'pointer', border: '1px solid #ccc' }} onClick={() => navigate('/village-map')}>
                                <h4 style={{ color: '#1565c0' }}>🗺️ Village MIS</h4>
                                <p style={{ color: '#333' }}>View village map</p>
                            </div>
                        </>
                    )}

                </div>
            </div>
        </div>
    );
};

export default Dashboard;
