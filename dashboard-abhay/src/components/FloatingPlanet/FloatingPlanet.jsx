import React from 'react';
import './FloatingPlanet.css';

const FloatingPlanet = ({ className = '' }) => {
  return (
    <div className={`floating-planet ${className}`}>
      <div className="planet">
        <div className="planet-surface"></div>
        <div className="planet-atmosphere"></div>
        <div className="planet-shadow"></div>
      </div>
    </div>
  );
};

export default FloatingPlanet;