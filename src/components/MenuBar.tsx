import React from 'react';

export const MenuBar: React.FC = () => {
  return (
    <div className="menu-bar">
      <div className="menu-item">File</div>
      <div className="menu-item">Edit</div>
      <div className="menu-item">View</div>
      <div className="menu-item">Go</div>
      <div className="menu-item">Favorites</div>
      <div className="menu-item">Tools</div>
      <div className="menu-item">Help</div>
    </div>
  );
};
