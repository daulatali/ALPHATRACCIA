import React, { useEffect, useRef, useState } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import 'leaflet.markercluster';
import 'leaflet.markercluster/dist/MarkerCluster.css';
import 'leaflet.markercluster/dist/MarkerCluster.Default.css';
import './MapArea.css';
import { FaCompass, FaCog, FaHome, FaBullseye, FaExclamationTriangle, FaPlus, FaMinus, FaCrosshairs } from 'react-icons/fa';

const MapArea = ({ selectedVehicle, onVehicleClick }) => {
  const mapContainerRef = useRef(null);
  const mapInstanceRef = useRef(null);
  const [currentZoom, setCurrentZoom] = useState(13);

  const vehicles = [
    { id: 1, name: 'LNB-7784', position: [24.8607, 67.0011], info: 'Heavy Truck - Active<br/>Speed: 45 km/h' },
    { id: 2, name: 'PORT AREA', position: [24.8507, 67.0311], label: '12', info: 'Port Area Zone' },
    { id: 3, name: 'MH-14.DM.9021', position: [24.855, 67.015], info: 'Idle Truck - 0 km/h' }
    // Add more vehicles here
  ];

  const [events, setEvents] = useState([
    { vehicle: 'TRUCK SC-9042', type: 'OVERSPEEDING', speed: '105 km/h', time: 'Just now' }
  ]);

  useEffect(() => {
    if (!mapInstanceRef.current && mapContainerRef.current) {
      const map = L.map(mapContainerRef.current, {
        center: [24.8607, 67.0011],
        zoom: 13,
        zoomControl: false
      });

      L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '© OpenStreetMap',
        maxZoom: 19,
        minZoom: 3
      }).addTo(map);

      mapInstanceRef.current = map;

      // ✅ Create Marker Cluster Group
      const markersCluster = L.markerClusterGroup();

      vehicles.forEach(vehicle => {
        let marker;

        if (vehicle.label) {
          // Port / Zone marker
          const portIcon = L.divIcon({
            className: 'custom-port-marker',
            html: `<div class="port-marker-circle">${vehicle.label}</div>`,
            iconSize: [34, 34],
            iconAnchor: [17, 17]
          });
          marker = L.marker(vehicle.position, { icon: portIcon });
        } else {
          // Vehicle marker
          const vehicleIcon = L.divIcon({
            className: 'custom-vehicle-marker',
            html: `<div class="vehicle-marker-pin"></div>`,
            iconSize: [36, 46],
            iconAnchor: [18, 46],
            popupAnchor: [0, -46]
          });
          marker = L.marker(vehicle.position, { icon: vehicleIcon });
          marker.on('click', () => onVehicleClick && onVehicleClick(vehicle));
        }

        marker.bindPopup(`<div class="vehicle-popup"><strong>${vehicle.name}</strong><br/>${vehicle.info}</div>`);

        markersCluster.addLayer(marker); // ✅ Add to cluster
      });

      map.addLayer(markersCluster); // ✅ Add cluster group to map

      map.on('zoomend', () => setCurrentZoom(map.getZoom()));
    }

    return () => {
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove();
        mapInstanceRef.current = null;
      }
    };
  }, [onVehicleClick]);

  // Zoom & Recenter controls
  const handleZoomIn = () => mapInstanceRef.current?.zoomIn();
  const handleZoomOut = () => mapInstanceRef.current?.zoomOut();
  const handleRecenter = () => mapInstanceRef.current?.setView([24.8607, 67.0011], 13);

  return (
    <div className="map-area-container">
      <div ref={mapContainerRef} className="leaflet-map-view"></div>

      {/* Left Top Professional Icons */}
      <div className="map-left-controls">
        <button className="map-tool-btn" title="Navigate"><FaCompass /></button>
        <button className="map-tool-btn" title="Settings"><FaCog /></button>
        <button className="map-tool-btn" title="Home"><FaHome /></button>
        <button className="map-tool-btn" title="Options"><FaBullseye /></button> {/* ✅ Updated Option Icon */}
      </div>

      {/* Right-Bottom Events */}
      <div className="map-events-overlay">
        {events.map((event, idx) => (
          <div key={idx} className="map-event-card">
            <button className="event-close-btn"><FaCrosshairs /></button>
            <div className="event-icon"><FaExclamationTriangle /></div>
            <div className="event-content">
              <div className="event-type">{event.type}</div>
              <div className="event-vehicle">{event.vehicle}</div>
              <div className="event-detail">{event.speed} detected</div>
            </div>
            <div className="event-time">{event.time}</div>
          </div>
        ))}
      </div>

      {/* Zoom Controls */}
      <div className="map-zoom-controls">
        <button className="zoom-control-btn" onClick={handleZoomIn}><FaPlus /></button>
        <button className="zoom-control-btn" onClick={handleZoomOut}><FaMinus /></button>
        <button className="zoom-control-btn" onClick={handleRecenter}><FaCrosshairs /></button>
      </div>
    </div>
  );
};

export default MapArea;
