import React, { useState, useEffect } from 'react';
import axios from 'axios';

const FertilizerPlanner = () => {
    const [lands, setLands] = useState([]);
    const [plans, setPlans] = useState([]);
    const [formData, setFormData] = useState({
        landId: '',
        crop: ''
    });
    const [loading, setLoading] = useState(false);
    const token = JSON.parse(localStorage.getItem('userInfo'))?.token;

    useEffect(() => {
        const fetchData = async () => {
            try {
                const config = { headers: { Authorization: `Bearer ${token}` } };
                const landRes = await axios.get('http://localhost:5000/api/land', config);
                const planRes = await axios.get('http://localhost:5000/api/plans', config);
                setLands(landRes.data);
                setPlans(planRes.data);
            } catch (error) {
                console.error(error);
            }
        };
        if (token) fetchData();
    }, [token]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            const config = { headers: { Authorization: `Bearer ${token}` } };
            const { data } = await axios.post('http://localhost:5000/api/plans', formData, config);
            setPlans([data, ...plans]);
            // alert('Plan Generated!');
        } catch (error) {
            console.error('Error generating plan', error);
        }
        setLoading(false);
    };

    return (
        <div className="container animate-fade-in" style={{ paddingTop: '20px' }}>
            <h2 style={{ color: '#2c3e50', fontWeight: 'bold', textShadow: '2px 2px 4px rgba(255,255,255,0.8)' }}>🌱 Crop Nutrition Planner</h2>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '20px' }}>
                {/* Form */}
                <div className="card" style={{ backgroundColor: 'rgba(255, 255, 255, 0.95)' }}>
                    <h3 style={{ color: '#333' }}>Create New Plan</h3>
                    <form onSubmit={handleSubmit}>
                        <div className="form-group">
                            <label className="form-label" style={{ color: '#333', fontWeight: '500' }}>Select Land Parcel</label>
                            <select className="form-control" required
                                value={formData.landId} onChange={e => setFormData({ ...formData, landId: e.target.value })}>
                                <option value="">-- Select Land --</option>
                                {lands.map(land => (
                                    <option key={land._id} value={land._id}>{land.locationName} ({land.areaSize} Acres)</option>
                                ))}
                            </select>
                        </div>
                        <div className="form-group">
                            <label className="form-label" style={{ color: '#333', fontWeight: '500' }}>Select Crop</label>
                            <select className="form-control" required
                                value={formData.crop} onChange={e => setFormData({ ...formData, crop: e.target.value })}>
                                <option value="">-- Select Crop --</option>
                                <option value="Wheat">Wheat</option>
                                <option value="Rice">Rice</option>
                                <option value="Maize">Maize</option>
                                <option value="Sugarcane">Sugarcane</option>
                                <option value="Cotton">Cotton</option>
                            </select>
                        </div>
                        <button type="submit" className="btn btn-primary" style={{ width: '100%' }} disabled={loading}>
                            {loading ? 'Calculating...' : 'Generate Plan'}
                        </button>
                    </form>
                </div>

                {/* Results */}
                <div>
                    <h3 style={{ color: '#2c3e50', textShadow: '1px 1px 2px rgba(255,255,255,0.8)' }}>Your Fertilizer Plans</h3>
                    {plans.length === 0 ? <p style={{ color: '#333', background: 'rgba(255,255,255,0.8)', padding: '10px', borderRadius: '5px' }}>No plans generated yet.</p> : (
                        plans.map(plan => (
                            <div key={plan._id} className="card" style={{ marginBottom: '20px', borderLeft: '5px solid var(--secondary-color)', backgroundColor: 'rgba(255, 255, 255, 0.95)' }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                                    <h3 style={{ margin: '0', color: '#2e7d32' }}>{plan.crop}</h3>
                                    <span style={{ color: '#555', fontSize: '0.9rem', fontWeight: 'bold' }}>{new Date(plan.createdAt).toLocaleDateString()}</span>
                                </div>
                                <p style={{ color: '#333' }}><strong>Land:</strong> {plan.land?.locationName} ({plan.land?.areaSize} Acres)</p>

                                <div style={{ display: 'flex', gap: '15px', margin: '15px 0' }}>
                                    <div style={{ background: '#e3f2fd', padding: '10px', borderRadius: '5px', flex: 1, textAlign: 'center', color: '#0d47a1' }}>
                                        <b style={{ display: 'block', fontSize: '1.2rem' }}>{plan.recommendations.urea} kg</b> Urea
                                    </div>
                                    <div style={{ background: '#f3e5f5', padding: '10px', borderRadius: '5px', flex: 1, textAlign: 'center', color: '#4a148c' }}>
                                        <b style={{ display: 'block', fontSize: '1.2rem' }}>{plan.recommendations.dap} kg</b> DAP
                                    </div>
                                    <div style={{ background: '#ffebee', padding: '10px', borderRadius: '5px', flex: 1, textAlign: 'center', color: '#b71c1c' }}>
                                        <b style={{ display: 'block', fontSize: '1.2rem' }}>{plan.recommendations.mop} kg</b> MOP
                                    </div>
                                </div>

                                <div>
                                    <strong style={{ color: '#333' }}>📅 Application Schedule:</strong>
                                    <ul style={{ paddingLeft: '20px', marginTop: '5px' }}>
                                        {plan.schedule.map((step, idx) => (
                                            <li key={idx} style={{ marginBottom: '10px', color: '#333' }}>
                                                <div style={{ fontWeight: 'bold', color: '#2e7d32' }}>{step.stage}</div>
                                                <div>{step.action}</div>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </div>
                        ))
                    )}
                </div>
            </div>
        </div>
    );
};

export default FertilizerPlanner;
