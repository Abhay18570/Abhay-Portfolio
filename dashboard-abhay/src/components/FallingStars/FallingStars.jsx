import React, { useEffect, useState } from 'react';
import './FallingStars.css';

const FallingStars = () => {
  const [stars, setStars] = useState([]);

  useEffect(() => {
    const createStar = () => {
      const id = Date.now() + Math.random();
      const star = {
        id,
        left: Math.random() * 100,
        delay: Math.random() * 10,
        duration: 2 + Math.random() * 3,
      };
      setStars(prev => [...prev, star]);

      // Remove star after animation
      setTimeout(() => {
        setStars(prev => prev.filter(s => s.id !== id));
      }, (star.duration + star.delay) * 1000);
    };

    // Create stars at random intervals
    const interval = setInterval(createStar, 3000 + Math.random() * 5000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="falling-stars">
      {stars.map(star => (
        <div
          key={star.id}
          className="falling-star"
          style={{
            left: `${star.left}%`,
            animationDelay: `${star.delay}s`,
            animationDuration: `${star.duration}s`,
          }}
        />
      ))}
    </div>
  );
};

export default FallingStars;