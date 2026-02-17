import React, { useState } from 'react';
import TopHeader from './components/TopHeader/TopHeader';
import LeftSidebar from './components/LeftSidebar/LeftSidebar';
import MapArea from './components/MapArea/MapArea';
import BottomPanel from './components/BottomPanel/BottomPanel';
import './App.css';

function App() {
  const [selectedVehicle, setSelectedVehicle] = useState(null);

  return (
    <div className="app-container">
      <TopHeader />
      
      <div className="app-main-layout">
        <LeftSidebar 
          selectedVehicle={selectedVehicle}
          setSelectedVehicle={setSelectedVehicle}
        />
        
        <div className="app-center-content">
          <MapArea selectedVehicle={selectedVehicle} />

          {/* ✅ CLOSE FIX ADDED HERE */}
          <BottomPanel 
            selectedVehicle={selectedVehicle}
            onClose={() => setSelectedVehicle(null)}
          />

        </div>
      </div>
    </div>
  );
}

export default App;
