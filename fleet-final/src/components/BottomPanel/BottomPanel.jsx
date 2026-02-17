import React, { useState, useEffect } from 'react';
import './BottomPanel.css';

import {
  FaStopwatch,
  FaMobileAlt,
  FaChartBar,
  FaHome,
  FaMountain,
  FaCompass,
  FaMapMarkerAlt,
  FaBullseye,
  FaCar,
  FaClock,
  FaBatteryFull
} from "react-icons/fa";

const BottomPanel = ({ selectedVehicle, onClose }) => {
  const [activeTab, setActiveTab] = useState('data');
  const [vehicleData, setVehicleData] = useState(null);

  // Update vehicle data when selectedVehicle changes
  useEffect(() => {
    if (selectedVehicle) {
      setVehicleData({
        odometer: selectedVehicle.odometer || '13,390 km',
        simCard: selectedVehicle.simCard || '923701858547',
        status: selectedVehicle.status || 'Moving - 45 km/h',
        address: selectedVehicle.address || 'Industrial Estate, Karachi',
        altitude: selectedVehicle.altitude || '28 m',
        angle: selectedVehicle.angle || '295°',
        zone: selectedVehicle.zone || 'KHI.Main (0.00 km)',
        position: selectedVehicle.position || '24.828, 67.269',
        speed: selectedVehicle.speed || '45 kph',
        timePos: selectedVehicle.timePos || '14:13:41',
        timeServ: selectedVehicle.timeServ || '14:15:54',
        battery: selectedVehicle.battery || 'CONNECTED'
      });
    } else {
      setVehicleData(null); // No vehicle selected
    }
  }, [selectedVehicle]);

  if (!vehicleData) return null; // Hide panel if no vehicle selected

  return (
    <div className="bottom-panel-container">

      {/* Tab Header */}
      <div className="panel-tab-header">
        <div className="panel-tabs">
          <button
            className={`panel-tab-btn ${activeTab === 'data' ? 'active-panel-tab' : ''}`}
            onClick={() => setActiveTab('data')}
          >
            DATA
          </button>

          <button
            className={`panel-tab-btn ${activeTab === 'graph' ? 'active-panel-tab' : ''}`}
            onClick={() => setActiveTab('graph')}
          >
            GRAPH
          </button>

          <button
            className={`panel-tab-btn ${activeTab === 'messages' ? 'active-panel-tab' : ''}`}
            onClick={() => setActiveTab('messages')}
          >
            MESSAGES
          </button>
        </div>

        {/* Status & Close */}
        <div className="panel-status-section">
          <span className="engine-status engine-on">● ENGINE ON</span>
          <span className="engine-status engine-off">○ ENGINE OFF</span>

          
          <button
            className="panel-close-btn"
            onClick={() => onClose && onClose()} // ✅ cross button functional
            title="Close Panel"
          >
            ✕
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="panel-content-area">
        {activeTab === 'data' && (
          <div className="data-grid-layout">

            <div className="data-field-item">
              <FaStopwatch className="field-icon" />
              <span className="field-label">ODOMETER</span>
              <span className="field-value">{vehicleData.odometer}</span>
            </div>

            <div className="data-field-item">
              <FaMobileAlt className="field-icon" />
              <span className="field-label">SIM CARD</span>
              <span className="field-value">{vehicleData.simCard}</span>
            </div>

            <div className="data-field-item">
              <FaChartBar className="field-icon" />
              <span className="field-label">STATUS</span>
              <span className="field-value">{vehicleData.status}</span>
            </div>

            <div className="data-field-item">
              <FaHome className="field-icon" />
              <span className="field-label">ADDRESS</span>
              <span className="field-value">{vehicleData.address}</span>
            </div>

            <div className="data-field-item">
              <FaMountain className="field-icon" />
              <span className="field-label">ALTITUDE</span>
              <span className="field-value">{vehicleData.altitude}</span>
            </div>

            <div className="data-field-item">
              <FaCompass className="field-icon" />
              <span className="field-label">ANGLE</span>
              <span className="field-value">{vehicleData.angle}</span>
            </div>

            <div className="data-field-item">
              <FaMapMarkerAlt className="field-icon" />
              <span className="field-label">ZONE</span>
              <span className="field-value">{vehicleData.zone}</span>
            </div>

            <div className="data-field-item">
              <FaBullseye className="field-icon" />
              <span className="field-label">POSITION</span>
              <span className="field-value">{vehicleData.position}</span>
            </div>

            <div className="data-field-item">
              <FaCar className="field-icon" />
              <span className="field-label">SPEED</span>
              <span className="field-value">{vehicleData.speed}</span>
            </div>

            <div className="data-field-item">
              <FaClock className="field-icon" />
              <span className="field-label">TIME (POS)</span>
              <span className="field-value">{vehicleData.timePos}</span>
            </div>

            <div className="data-field-item">
              <FaClock className="field-icon" />
              <span className="field-label">TIME (SERV)</span>
              <span className="field-value">{vehicleData.timeServ}</span>
            </div>

            <div className="data-field-item">
              <FaBatteryFull className="field-icon" />
              <span className="field-label">BATTERY</span>
              <span className="field-value value-success">{vehicleData.battery}</span>
            </div>

          </div>
        )}
      </div>

    </div>
  );
};

export default BottomPanel;
