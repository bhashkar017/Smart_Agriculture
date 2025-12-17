import React, { useState, useEffect } from 'react';
import axios from 'axios';

const FarmerRecords = () => {
    const [farmers, setFarmers] = useState([]);
    const token = JSON.parse(localStorage.getItem('userInfo'))?.token;

    useEffect(() => {
        const fetchFarmers = async () => {
            try {
                const config = { headers: { Authorization: `Bearer ${token}` } };
                const { data } = await axios.get('http://localhost:5000/api/auth/users', config);
                setFarmers(data);
            } catch (error) {
                console.error(error);
            }
        };
        if (token) fetchFarmers();
    }, [token]);






    return (
        <div className="container animate-fade-in" style={{ paddingTop: '20px' }}>
            <h2 style={{ color: '#2c3e50', fontWeight: 'bold', textShadow: '2px 2px 4px rgba(255,255,255,0.8)' }}>👥 Farmer Database</h2>

            <div className="card" style={{ backgroundColor: 'rgba(255, 255, 255, 0.95)' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                    <thead>
                        <tr style={{ background: '#f1f8e9', textAlign: 'left' }}>
                            <th style={{ padding: '10px', color: '#1b5e20' }}>Name</th>
                            <th style={{ padding: '10px', color: '#1b5e20' }}>Email</th>
                            <th style={{ padding: '10px', color: '#1b5e20' }}>Location</th>
                            <th style={{ padding: '10px', color: '#1b5e20' }}>Role</th>
                        </tr>
                    </thead>
                    <tbody>
                        {farmers.map(farmer => (
                            <tr key={farmer._id} style={{ borderBottom: '1px solid #eee' }}>
                                <td style={{ padding: '10px', color: '#333' }}>{farmer.name}</td>
                                <td style={{ padding: '10px', color: '#333' }}>{farmer.email}</td>
                                <td style={{ padding: '10px', color: '#333' }}>{farmer.location}</td>
                                <td style={{ padding: '10px', color: '#333' }}>{farmer.role}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default FarmerRecords;
