import React, { useState, useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMapEvents } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import axios from 'axios';
import L from 'leaflet';
import markerIcon from 'leaflet/dist/images/marker-icon.png';
import markerShadow from 'leaflet/dist/images/marker-shadow.png';

// Fix Leaflet Default Icon Issue
let DefaultIcon = L.icon({
    iconUrl: markerIcon,
    shadowUrl: markerShadow,
    iconSize: [25, 41],
    iconAnchor: [12, 41]
});
L.Marker.prototype.options.icon = DefaultIcon;

const LocationMarker = ({ setPosition, position }) => {
    useMapEvents({
        click(e) {
            setPosition(e.latlng);
        },
    });

    return position === null ? null : (
        <Marker position={position}>
            <Popup>Selected Location</Popup>
        </Marker>
    );
};

const LandManagement = () => {
    const [lands, setLands] = useState([]);
    const [formData, setFormData] = useState({
        areaSize: '',
        soilType: '',
        waterAvailability: '',
        locationName: ''
    });
    const [position, setPosition] = useState(null); // { lat, lng }
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState('');

    const token = JSON.parse(localStorage.getItem('userInfo'))?.token;

    const fetchLands = async () => {
        try {
            const config = { headers: { Authorization: `Bearer ${token}` } };
            const { data } = await axios.get('http://localhost:5000/api/land', config);
            setLands(data);
        } catch (error) {
            console.error('Error fetching lands', error);
        }
    };

    useEffect(() => {
        if (token) fetchLands();
    }, [token]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!position) {
            setMessage('Please select a location on the map');
            return;
        }

        setLoading(true);
        try {
            const config = { headers: { Authorization: `Bearer ${token}` } };
            const safeCoordinates = { lat: position.lat, lng: position.lng };

            await axios.post('http://localhost:5000/api/land', {
                ...formData,
                coordinates: safeCoordinates // Ensure clean object
            }, config);

            setMessage('Land added successfully!');
            setFormData({ areaSize: '', soilType: '', waterAvailability: '', locationName: '' });
            setPosition(null);

            // Force fetch
            await fetchLands();
        } catch (error) {
            const errorMsg = error.response?.data?.message || error.message || 'Failed to add land';
            setMessage(errorMsg);
            console.error('Add Land Error:', error);
        }
        setLoading(false);
    };

    return (
        <div className="container animate-fade-in" style={{ paddingTop: '20px' }}>
            <h2 style={{ color: '#2c3e50', fontWeight: 'bold', textShadow: '2px 2px 4px rgba(255,255,255,0.8)' }}>🌱 Land Records Management</h2>
            {message && <div style={{ marginBottom: '10px', color: message.includes('success') ? 'green' : 'red', background: 'white', padding: '5px', borderRadius: '4px' }}>{message}</div>}

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
                {/* Add Land Form */}
                <div className="card" style={{ backgroundColor: 'rgba(255, 255, 255, 0.95)' }}>
                    <h3 style={{ color: '#333' }}>Add New Land Parcel</h3>
                    <form onSubmit={handleSubmit}>
                        <div className="form-group">
                            <label className="form-label" style={{ color: '#333', fontWeight: '500' }}>Location Name</label>
                            <input type="text" className="form-control" required
                                value={formData.locationName} onChange={e => setFormData({ ...formData, locationName: e.target.value })} placeholder="e.g. North Field" />
                        </div>
                        <div className="form-group">
                            <label className="form-label" style={{ color: '#333', fontWeight: '500' }}>Area Size (Acres)</label>
                            <input type="number" className="form-control" required
                                value={formData.areaSize} onChange={e => setFormData({ ...formData, areaSize: e.target.value })} />
                        </div>
                        <div className="form-group">
                            <label className="form-label" style={{ color: '#333', fontWeight: '500' }}>Soil Type</label>
                            <select className="form-control" required
                                value={formData.soilType} onChange={e => setFormData({ ...formData, soilType: e.target.value })}>
                                <option value="">Select Soil Type</option>
                                <option value="Alluvial">Alluvial</option>
                                <option value="Black">Black</option>
                                <option value="Red">Red</option>
                                <option value="Clay">Clay</option>
                                <option value="Sandy">Sandy</option>
                            </select>
                        </div>
                        <div className="form-group">
                            <label className="form-label" style={{ color: '#333', fontWeight: '500' }}>Water Availability</label>
                            <select className="form-control" required
                                value={formData.waterAvailability} onChange={e => setFormData({ ...formData, waterAvailability: e.target.value })}>
                                <option value="">Select Water Source</option>
                                <option value="High (Canal/Tube Well)">High (Canal/Tube Well)</option>
                                <option value="Moderate">Moderate</option>
                                <option value="Low (Rainfed)">Low (Rainfed)</option>
                            </select>
                        </div>
                        <div className="form-group">
                            <label className="form-label" style={{ color: '#333', fontWeight: '500' }}>Mark Location on Map:</label>
                            <div style={{ height: '400px', width: '100%', border: '1px solid #ccc', marginBottom: '20px' }}>
                                <MapContainer center={[20.5937, 78.9629]} zoom={5} style={{ height: '100%', width: '100%' }}>
                                    <TileLayer
                                        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                                        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                                    />
                                    <LocationMarker setPosition={setPosition} position={position} />
                                </MapContainer>
                            </div>
                            {position && <p style={{ fontSize: '0.9rem', color: '#666', background: 'white', padding: '2px 5px', borderRadius: '3px', display: 'inline-block' }}>Lat: {position.lat.toFixed(4)}, Lng: {position.lng.toFixed(4)}</p>}
                        </div>

                        <button type="submit" className="btn btn-primary" disabled={loading} style={{ width: '100%' }}>
                            {loading ? 'Saving...' : 'Add Land'}
                        </button>
                    </form>
                </div>

                {/* List of Lands */}
                <div>
                    <h3 style={{ color: '#2c3e50', textShadow: '1px 1px 2px rgba(255,255,255,0.8)' }}>My Lands</h3>
                    {lands.length === 0 ? <p style={{ color: '#333', background: 'rgba(255,255,255,0.8)', padding: '10px', borderRadius: '5px' }}>No lands added yet.</p> : (
                        lands.map(land => (
                            <div key={land._id} className="card" style={{ padding: '15px', backgroundColor: 'rgba(255, 255, 255, 0.95)', marginBottom: '15px' }}>
                                <h4 style={{ margin: '0 0 10px 0', color: '#2e7d32' }}>{land.locationName}</h4>
                                <p style={{ color: '#333' }}><strong>Area:</strong> {land.areaSize} Acres</p>
                                <p style={{ color: '#333' }}><strong>Soil:</strong> {land.soilType}</p>
                                <p style={{ color: '#333' }}><strong>Water:</strong> {land.waterAvailability}</p>
                                <div style={{ height: '150px', width: '100%', marginTop: '10px' }}>
                                    <MapContainer center={[land.coordinates.lat, land.coordinates.lng]} zoom={13} style={{ height: '100%', width: '100%' }} dragging={false} scrollWheelZoom={false} zoomControl={false} doubleClickZoom={false}>
                                        <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
                                        <Marker position={[land.coordinates.lat, land.coordinates.lng]} />
                                    </MapContainer>
                                </div>
                            </div>
                        ))
                    )}
                </div>
            </div>
        </div>
    );
};

export default LandManagement;
