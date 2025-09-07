
import React, { useEffect, useState } from 'react';

const FloatingHearts = () => {
  const [hearts, setHearts] = useState([]);

  useEffect(() => {
    const createHeart = () => {
      const heart = {
        id: Math.random(),
        left: Math.random() * 100,
        animationDuration: Math.random() * 3 + 4,
        size: Math.random() * 10 + 15,
      };
      return heart;
    };

    const interval = setInterval(() => {
      setHearts(prev => {
        const newHearts = [...prev, createHeart()];
        return newHearts.slice(-15); // Keep only last 15 hearts
      });
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const cleanup = setTimeout(() => {
      setHearts(prev => prev.slice(1));
    }, 7000);

    return () => clearTimeout(cleanup);
  }, [hearts]);

  return (
    <div className="floating-hearts">
      {hearts.map(heart => (
        <div
          key={heart.id}
          className="heart"
          style={{
            left: `${heart.left}%`,
            fontSize: `${heart.size}px`,
            animationDuration: `${heart.animationDuration}s`,
          }}
        >
          💖
        </div>
      ))}
    </div>
  );
};

export default FloatingHearts;
