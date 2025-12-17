import React, { useState, useEffect } from 'react';
import axios from 'axios';

const HousingScheme = () => {
    const [applications, setApplications] = useState([]);
    const [formData, setFormData] = useState({
        aadhaarNumber: '',
        annualIncome: '',
        currentHousingStatus: '',
        description: ''
    });
    const [message, setMessage] = useState('');
    const user = JSON.parse(localStorage.getItem('userInfo'));
    const token = user?.token;

    useEffect(() => {
        const fetchApplications = async () => {
            try {
                const config = { headers: { Authorization: `Bearer ${token}` } };
                const { data } = await axios.get('http://localhost:5000/api/housing', config);
                setApplications(data);
            } catch (error) {
                console.error(error);
            }
        };
        if (token) fetchApplications();
    }, [token]);

    const handleApply = async (e) => {
        e.preventDefault();
        try {
            const config = { headers: { Authorization: `Bearer ${token}` } };
            await axios.post('http://localhost:5000/api/housing', formData, config);
            setMessage('Application Submitted Successfully!');
            // Refresh logic (simplified)
            window.location.reload();
        } catch (error) {
            setMessage(error.response?.data?.message || 'Submission Failed');
        }
    };

    const handleAction = async (id, status) => {
        try {
            const config = { headers: { Authorization: `Bearer ${token}` } };
            await axios.put(`http://localhost:5000/api/housing/${id}`, { status }, config);
            // Update local state
            setApplications(applications.map(app => app._id === id ? { ...app, status } : app));
        } catch (error) {
            console.error('Action failed', error);
        }
    };

    return (
        <div className="container animate-fade-in" style={{ paddingTop: '20px' }}>
            <h2 style={{ color: '#2c3e50', fontWeight: 'bold', textShadow: '2px 2px 4px rgba(255,255,255,0.8)' }}>🏠 Pradhan Mantri Awas Yojana (MIS)</h2>
            {message && <div style={{ marginBottom: '10px', color: 'blue', background: 'white', padding: '5px', borderRadius: '4px' }}>{message}</div>}

            {user.role === 'farmer' && (
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>

                    {/* Application Form */}
                    {applications.length > 0 && applications[0].status === 'Pending' ? (
                        <div className="card" style={{ backgroundColor: 'rgba(255, 255, 255, 0.95)' }}>
                            <h3 style={{ color: '#333' }}>Application Status</h3>
                            <div style={{ padding: '20px', background: '#fff3e0', borderRadius: '5px', border: '1px solid #ffe0b2' }}>
                                <h4 style={{ color: '#e65100' }}>Status: {applications[0].status}</h4>
                                <p style={{ color: '#333' }}>Ref ID: {applications[0]._id}</p>
                            </div>
                        </div>
                    ) : (
                        <div className="card" style={{ backgroundColor: 'rgba(255, 255, 255, 0.95)' }}>
                            <h3 style={{ color: '#333' }}>Apply for Housing</h3>
                            <form onSubmit={handleApply}>
                                <div className="form-group">
                                    <label className="form-label" style={{ color: '#333', fontWeight: '500' }}>Aadhaar Number</label>
                                    <input type="text" className="form-control" required
                                        value={formData.aadhaarNumber} onChange={e => setFormData({ ...formData, aadhaarNumber: e.target.value })} />
                                </div>
                                <div className="form-group">
                                    <label className="form-label" style={{ color: '#333', fontWeight: '500' }}>Annual Income (₹)</label>
                                    <input type="number" className="form-control" required
                                        value={formData.annualIncome} onChange={e => setFormData({ ...formData, annualIncome: e.target.value })} />
                                </div>
                                <div className="form-group">
                                    <label className="form-label" style={{ color: '#333', fontWeight: '500' }}>Current Housing Status</label>
                                    <select className="form-control" required
                                        value={formData.currentHousingStatus} onChange={e => setFormData({ ...formData, currentHousingStatus: e.target.value })}>
                                        <option value="">-- Select Status --</option>
                                        <option value="Kutcha">Kutcha House</option>
                                        <option value="Homeless">Homeless</option>
                                    </select>
                                </div>
                                <div className="form-group">
                                    <label className="form-label" style={{ color: '#333', fontWeight: '500' }}>Description / Need</label>
                                    <textarea className="form-control"
                                        value={formData.description} onChange={e => setFormData({ ...formData, description: e.target.value })}></textarea>
                                </div>
                                <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>Submit Application</button>
                            </form>
                        </div>
                    )}

                    {/* Previous Applications */}
                    <div>
                        <h3 style={{ color: '#2c3e50', textShadow: '1px 1px 2px rgba(255,255,255,0.8)' }}>History</h3>
                        {applications.map(app => (
                            <div key={app._id} className="card" style={{ backgroundColor: 'rgba(255, 255, 255, 0.95)', marginBottom: '15px' }}>
                                <h4 style={{ color: '#333' }}>{new Date(app.createdAt).toLocaleDateString()}</h4>
                                <p style={{ color: '#333' }}>Status: <span style={{ fontWeight: 'bold', color: app.status === 'Approved' ? 'green' : app.status === 'Rejected' ? 'red' : 'orange' }}>{app.status}</span></p>
                            </div>
                        ))}
                    </div>
                </div>
            )}

            {user.role === 'officer' && (
                <div>
                    <h3 style={{ color: '#2c3e50', textShadow: '1px 1px 2px rgba(255,255,255,0.8)' }}>Pending Applications</h3>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '20px' }}>
                        {applications.length === 0 && <p style={{ backgroundColor: 'rgba(255,255,255,0.8)', padding: '10px', borderRadius: '5px' }}>No applications found.</p>}
                        {applications.map(app => (
                            <div key={app._id} className="card" style={{ borderLeft: `5px solid ${app.status === 'Approved' ? 'green' : 'orange'}`, backgroundColor: 'rgba(255, 255, 255, 0.95)' }}>
                                <h4 style={{ color: '#333' }}>Applicant: {app.farmer?.name}</h4>
                                <p style={{ color: '#333' }}><strong>Income:</strong> ₹{app.annualIncome}</p>
                                <p style={{ color: '#333' }}><strong>Condition:</strong> {app.currentHousingStatus}</p>
                                <p style={{ color: '#333' }}><strong>Status:</strong> {app.status}</p>

                                {app.status === 'Pending' && (
                                    <div style={{ display: 'flex', gap: '10px', marginTop: '10px' }}>
                                        <button className="btn" style={{ background: 'green', color: 'white' }} onClick={() => handleAction(app._id, 'Approved')}>Approve</button>
                                        <button className="btn" style={{ background: 'red', color: 'white' }} onClick={() => handleAction(app._id, 'Rejected')}>Reject</button>
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
};

export default HousingScheme;
