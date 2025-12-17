import React, { useState, useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import axios from 'axios';
import L from 'leaflet';

const VillageMap = () => {
    const [lands, setLands] = useState([]);
    const [loading, setLoading] = useState(true);
    const token = JSON.parse(localStorage.getItem('userInfo'))?.token;

    useEffect(() => {
        const fetchAllLands = async () => {
            try {
                const config = { headers: { Authorization: `Bearer ${token}` } };
                // The existing /api/land endpoint returns ALL lands for officers
                const { data } = await axios.get('http://localhost:5000/api/land', config);
                setLands(data);
                setLoading(false);
            } catch (error) {
                console.error(error);
                setLoading(false);
            }
        };
        if (token) fetchAllLands();
    }, [token]);

    return (
        <div className="container animate-fade-in" style={{ paddingTop: '20px' }}>
            <h2 style={{ color: '#2c3e50', fontWeight: 'bold', textShadow: '2px 2px 4px rgba(255,255,255,0.8)' }}>🗺️ Village GIS Overview</h2>
            <div className="card" style={{ height: '500px', padding: '0', border: '5px solid white' }}>
                <MapContainer center={[20.5937, 78.9629]} zoom={5} style={{ height: '100%', width: '100%', borderRadius: '5px' }}>
                    <TileLayer
                        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                        attribution='&copy; OpenStreetMap contributors'
                    />
                    {lands.map(land => (
                        <Marker key={land._id} position={[land.coordinates.lat, land.coordinates.lng]}>
                            <Popup>
                                <strong>{land.locationName}</strong><br />
                                Farmer: {land.farmer?.name}<br />
                                Area: {land.areaSize} Acres<br />
                                Soil: {land.soilType}
                            </Popup>
                        </Marker>
                    ))}
                </MapContainer>
            </div>
            <div style={{ marginTop: '20px' }}>
                <h3 style={{ color: '#2c3e50', textShadow: '1px 1px 2px rgba(255,255,255,0.8)' }}>Stats</h3>
                <div style={{ display: 'flex', gap: '20px' }}>
                    <div className="card" style={{ flex: 1, textAlign: 'center', backgroundColor: 'rgba(255, 255, 255, 0.95)' }}>
                        <h1 style={{ color: '#2e7d32' }}>{lands.length}</h1>
                        <p style={{ color: '#333' }}>Total Land Parcels</p>
                    </div>
                    <div className="card" style={{ flex: 1, textAlign: 'center', backgroundColor: 'rgba(255, 255, 255, 0.95)' }}>
                        <h1 style={{ color: '#1565c0' }}>{lands.reduce((acc, curr) => acc + curr.areaSize, 0)}</h1>
                        <p style={{ color: '#333' }}>Total Acres Mapped</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default VillageMap;
