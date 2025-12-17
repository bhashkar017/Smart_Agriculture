import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import Login from './pages/Login';

// Placeholder components
// const Dashboard = () => <div className="container"><h2>Dashboard</h2><p>Welcome Farmer/Officer</p></div>;
import Dashboard from './pages/Dashboard';
import LandManagement from './pages/LandManagement';
import FertilizerPlanner from './pages/FertilizerPlanner';
import HousingScheme from './pages/HousingScheme';
import VillageMap from './pages/VillageMap';
import FarmerRecords from './pages/FarmerRecords';
const NotFound = () => <div className="container"><h2>404 Not Found</h2></div>;

import MotionBackground from './components/MotionBackground';
import Chatbot from './components/Chatbot';

function App() {
  return (
    <Router>
      <MotionBackground />
      <Navbar />
      <Chatbot />
      <div style={{ paddingTop: '20px' }}>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/land-management" element={<LandManagement />} />
          <Route path="/fertilizer-planner" element={<FertilizerPlanner />} />
          <Route path="/housing-scheme" element={<HousingScheme />} />
          <Route path="/village-map" element={<VillageMap />} />
          <Route path="/farmer-records" element={<FarmerRecords />} />

          <Route path="/" element={<Navigate to="/dashboard" replace />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
