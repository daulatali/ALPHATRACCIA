import React, { useState } from 'react';
import './SettingsModal.css';

const SettingsModal = ({ isOpen, onClose }) => {
  const [activeTab, setActiveTab] = useState('objects');
  const [activeSubTab, setActiveSubTab] = useState('objects');
  const [searchQuery, setSearchQuery] = useState('');

  const objects = [
    { id: 1, name: '117 Al Madina gas', imei: '866551037744955', group: '', active: true, expiresOn: '' },
    { id: 2, name: '1290', imei: '354735370002993', group: '', active: true, expiresOn: '' },
    { id: 3, name: '868003034800958', imei: '868003034800958', group: '', active: true, expiresOn: '' },
    { id: 4, name: 'ASG.916 ALTo', imei: '352093080051476', group: 'lahore', active: true, expiresOn: '' },
    { id: 5, name: 'BUE973', imei: '868003033952255', group: '', active: true, expiresOn: '2026-08-01' },
    { id: 6, name: 'LES 15', imei: '351742100924283', group: '', active: true, expiresOn: '' }
  ];

  const filteredObjects = objects.filter(obj =>
    obj.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    obj.imei.includes(searchQuery)
  );

  if (!isOpen) return null;

  return (
    <div className="settings-modal-overlay" onClick={onClose}>
      <div className="settings-modal" onClick={(e) => e.stopPropagation()}>
        {/* Header */}
        <div className="settings-header">
          <h2>Settings</h2>
          <button className="close-modal-btn" onClick={onClose}>✕</button>
        </div>

        {/* Main Tabs */}
        <div className="settings-main-tabs">
          <button 
            className={`main-tab ${activeTab === 'objects' ? 'active' : ''}`}
            onClick={() => setActiveTab('objects')}
          >
            Objects
          </button>
          <button 
            className={`main-tab ${activeTab === 'events' ? 'active' : ''}`}
            onClick={() => setActiveTab('events')}
          >
            Events
          </button>
          <button 
            className={`main-tab ${activeTab === 'templates' ? 'active' : ''}`}
            onClick={() => setActiveTab('templates')}
          >
            Templates
          </button>
          <button 
            className={`main-tab ${activeTab === 'kml' ? 'active' : ''}`}
            onClick={() => setActiveTab('kml')}
          >
            KML
          </button>
          <button 
            className={`main-tab ${activeTab === 'sms' ? 'active' : ''}`}
            onClick={() => setActiveTab('sms')}
          >
            SMS
          </button>
          <button 
            className={`main-tab ${activeTab === 'user' ? 'active' : ''}`}
            onClick={() => setActiveTab('user')}
          >
            User interface
          </button>
          <button 
            className={`main-tab ${activeTab === 'account' ? 'active' : ''}`}
            onClick={() => setActiveTab('account')}
          >
            My account
          </button>
          <button 
            className={`main-tab ${activeTab === 'sub' ? 'active' : ''}`}
            onClick={() => setActiveTab('sub')}
          >
            Sub accounts
          </button>
        </div>

        {/* Notice */}
        <div className="settings-notice">
          Newly added objects can be used for 14 days free.
        </div>

        {/* Sub Tabs */}
        <div className="settings-sub-tabs">
          <button 
            className={`sub-tab ${activeSubTab === 'objects' ? 'active' : ''}`}
            onClick={() => setActiveSubTab('objects')}
          >
            Objects
          </button>
          <button 
            className={`sub-tab ${activeSubTab === 'groups' ? 'active' : ''}`}
            onClick={() => setActiveSubTab('groups')}
          >
            Groups
          </button>
          <button 
            className={`sub-tab ${activeSubTab === 'drivers' ? 'active' : ''}`}
            onClick={() => setActiveSubTab('drivers')}
          >
            Drivers
          </button>
          <button 
            className={`sub-tab ${activeSubTab === 'passengers' ? 'active' : ''}`}
            onClick={() => setActiveSubTab('passengers')}
          >
            Passengers
          </button>
          <button 
            className={`sub-tab ${activeSubTab === 'trailers' ? 'active' : ''}`}
            onClick={() => setActiveSubTab('trailers')}
          >
            Trailers
          </button>
        </div>

        {/* Search Bar */}
        <div className="settings-search">
          <span className="search-icon">🔍</span>
          <input
            type="text"
            placeholder="Search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>

        {/* Objects Table */}
        <div className="settings-table-container">
          <table className="settings-table">
            <thead>
              <tr>
                <th><input type="checkbox" /></th>
                <th>Name ↕</th>
                <th>IMEI</th>
                <th>Group</th>
                <th>Active</th>
                <th>Expires on</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredObjects.map((obj) => (
                <tr key={obj.id}>
                  <td><input type="checkbox" /></td>
                  <td>{obj.name}</td>
                  <td>{obj.imei}</td>
                  <td>{obj.group || '-'}</td>
                  <td>
                    {obj.active && <span className="active-check">✓</span>}
                  </td>
                  <td>{obj.expiresOn || '-'}</td>
                  <td>
                    <div className="action-icons">
                      <button className="action-btn" title="Edit">✏️</button>
                      <button className="action-btn" title="Copy">📋</button>
                      <button className="action-btn" title="Share">🔗</button>
                      <button className="action-btn" title="Delete">🗑️</button>
                      <button className="action-btn" title="More">▲</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default SettingsModal;  // ← IMPORTANT!