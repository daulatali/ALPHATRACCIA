import React, { useState } from 'react';
import './LeftSidebar.css';
import { Battery, Eye, Zap } from 'lucide-react'; // ✅ Lucide icons

import { FaCube, FaBell, FaMapMarkerAlt, FaHistory } from 'react-icons/fa';
import { FiRefreshCw, FiPlus } from 'react-icons/fi';

const LeftSidebar = ({ selectedVehicle, setSelectedVehicle }) => {
  const [activeTab, setActiveTab] = useState('objects');
  const [searchQuery, setSearchQuery] = useState('');
  const [filterMode, setFilterMode] = useState('all');

  const [eyeSelected, setEyeSelected] = useState(false);
  const [boltSelected, setBoltSelected] = useState(false);

  // ✅ Updated vehicle data
  const vehiclesData = [
    {
      id: 1,
      name: 'LNB-7784 - HEAVY TRUCK',
      speed: 45,
      battery: 100,
      status: 'Active',
      time: '13:02 PM',
      icon: '🚛',
      online: true,
      gps: true
    },
    {
      id: 2,
      name: 'MH-14.DM.9021',
      speed: 0,
      battery: 20,
      status: 'Idle',
      time: '11:11 AM',
      icon: '🚚',
      online: false,
      gps: false
    }
  ];

  const [vehicles, setVehicles] = useState(
    vehiclesData.map(v => ({ ...v, selected: false }))
  );

  const filteredVehicles = vehicles.filter(v =>
    v.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // ✅ Logic Functions
  const getStatusDotColor = (vehicle) => vehicle.online ? 'green' : 'red';

  const getBatteryColor = (vehicle) => {
    let battery = vehicle.battery;
    if (typeof battery === "string") battery = battery.replace("%", "");
    battery = Number(battery);
    return battery <= 15 ? "red" : "green";
  };

  const getGpsColor = (vehicle) => vehicle.gps ? '#2563eb' : '#9ca3af';
  const getStatusText = (vehicle) => vehicle.online ? vehicle.status : 'Idle';

  const toggleAllVehicles = (type) => {
    if (type === 'eye') {
      const newState = !eyeSelected;
      setEyeSelected(newState);
      setVehicles(vehicles.map(v => ({ ...v, selected: newState })));
    }
    if (type === 'bolt') {
      const newState = !boltSelected;
      setBoltSelected(newState);
      setVehicles(vehicles.map(v => ({ ...v, selected: newState })));
    }
  };

  const handleVehicleClick = (vehicle) => {
    setVehicles(
      vehicles.map(v =>
        v.id === vehicle.id
          ? { ...v, selected: true }
          : { ...v, selected: false }
      )
    );
    setSelectedVehicle(vehicle);
  };

  return (
    <aside className="left-sidebar">

      {/* Tabs */}
      <div className="sidebar-tab-navigation">
        <button
          className={`sidebar-tab ${activeTab === 'objects' ? 'active-tab' : ''}`}
          onClick={() => setActiveTab('objects')}
        >
          <FaCube className="tab-icon" />
          <span className="tab-label">OBJECTS</span>
        </button>

        <button
          className={`sidebar-tab ${activeTab === 'events' ? 'active-tab' : ''}`}
          onClick={() => setActiveTab('events')}
        >
          <FaBell className="tab-icon" />
          <span className="tab-label">EVENTS</span>
        </button>

        <button
          className={`sidebar-tab ${activeTab === 'places' ? 'active-tab' : ''}`}
          onClick={() => setActiveTab('places')}
        >
          <FaMapMarkerAlt className="tab-icon" />
          <span className="tab-label">PLACES</span>
        </button>

        <button
          className={`sidebar-tab ${activeTab === 'history' ? 'active-tab' : ''}`}
          onClick={() => setActiveTab('history')}
        >
          <FaHistory className="tab-icon" />
          <span className="tab-label">HISTORY</span>
        </button>
      </div>

      {/* Search */}
      <div className="search-section">
        <div className="search-input-wrapper">
          <span className="search-icon">🔍</span>
          <input
            type="text"
            placeholder="Search objects..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="search-input"
          />
        </div>

        <button className="action-icon-btn"><FiRefreshCw /></button>
        <button className="action-icon-btn"><FiPlus /></button>
      </div>

      {/* Filters */}
      <div className="filter-section">
        <button className={`filter-button ${filterMode === 'all' ? 'active-filter' : ''}`}
          onClick={() => setFilterMode('all')}>
          ALL ASSETS
        </button>

        <button className={`filter-button ${filterMode === 'groups' ? 'active-filter' : ''}`}
          onClick={() => setFilterMode('groups')}>
          GROUPS
        </button>

        <button className={`filter-button ${filterMode === 'ungrouped' ? 'active-filter' : ''}`}
          onClick={() => setFilterMode('ungrouped')}>
          UNGROUPED
        </button>
      </div>

      {/* Master Selection */}
      <div className="master-selection-header">
        <label className="master-checkbox-label">
          <input
            type="checkbox"
            checked={eyeSelected}
            onChange={() => toggleAllVehicles('eye')}
            className="master-checkbox"
          />
          <Eye 
            size={20} 
            color={eyeSelected ? "#2563eb" : "#9ca3af"} 
            className="selection-icon-svg" 
          />
        </label>

        <label className="master-checkbox-label">
          <input
            type="checkbox"
            checked={boltSelected}
            onChange={() => toggleAllVehicles('bolt')}
            className="master-checkbox"
          />
          <Zap 
            size={20} 
            color={boltSelected ? "#facc15" : "#9ca3af"} 
            className="selection-icon-svg" 
          />
        </label>

        <span className="selection-text">MASTER SELECTION</span>
        <span className="selection-icon">📊</span>
      </div>

      {/* Vehicle List */}
      <div className="vehicle-list-container">
        {filteredVehicles.map((vehicle) => (
          <div key={vehicle.id}
            className={`vehicle-item ${vehicle.selected ? 'vehicle-selected' : ''}`}>

            {/* Top Row */}
            <div className="vehicle-top-row">
              <div className="vehicle-name-row"
                onClick={() => handleVehicleClick(vehicle)}>

                <input type="checkbox"
                  className="vehicle-checkbox"
                  checked={vehicle.selected}
                  readOnly />

                <div className="vehicle-name-text">
                  <span
                    className="status-dot"
                    style={{ backgroundColor: getStatusDotColor(vehicle) }}
                  ></span>
                  {vehicle.name}
                </div>
              </div>

              <button className="vehicle-menu-btn">⋮</button>
            </div>

            {/* Details */}
            <div className="vehicle-details">
              <span className="vehicle-emoji-icon">{vehicle.icon}</span>

              <div className="vehicle-info-column">

                <div className="vehicle-info-row">
                  <span>🚗 {vehicle.speed} km/h</span>
                  <span>🕐 {vehicle.time}</span>
                </div>

                <div className="vehicle-meta-row centered-meta">

                  <span
                    className="battery-indicator"
                    style={{ 
                      color: getBatteryColor(vehicle),
                      display: 'flex',
                      alignItems: 'center',
                      gap: '4px'
                    }}
                  >
                    <Battery 
                      color={getBatteryColor(vehicle)}
                      fill={getBatteryColor(vehicle)}
                      size={16}
                    />
                    <span>{vehicle.battery}%</span>
                  </span>

                  <span
                    className="connection-status"
                    style={{ color: getGpsColor(vehicle) }}
                  >
                    📡 {getStatusText(vehicle)}
                  </span>

                </div>
              </div>
            </div>

          </div>
        ))}
      </div>

    </aside>
  );
};

export default LeftSidebar;
