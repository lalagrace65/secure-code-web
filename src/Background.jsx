// Background.jsx
import { useEffect, useRef } from 'react';
import './Background.css';

export default function Background() {
  const containerRef = useRef(null);

  useEffect(() => {
    const blobs = containerRef.current.querySelectorAll('.fluid');

    const handleMouseMove = (e) => {
      const { clientX, clientY } = e;
      blobs.forEach((blob, index) => {
        // Move blobs slightly based on mouse position
        const moveX = (clientX / window.innerWidth - 0.5) * (20 + index * 10);
        const moveY = (clientY / window.innerHeight - 0.5) * (20 + index * 10);
        blob.style.transform = `translate(calc(-50% + ${moveX}px), calc(-50% + ${moveY}px)) scale(1.2)`;
      });
    };

    window.addEventListener('mousemove', handleMouseMove);

    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <div ref={containerRef}>
      <div className="fluid"></div>
      <div className="fluid"></div>
      <div className="fluid"></div>
      <div className="fluid"></div>
      <div className="fluid"></div>
      <div className="fluid"></div>
      <div className="fluid"></div>
      <div className="fluid"></div>
      
    </div>
  );
}
