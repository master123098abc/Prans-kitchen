import React, { useEffect, useState } from 'react';

export function FogIntro() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    // Only show if we haven't shown it in this session yet
    const hasShown = sessionStorage.getItem('fogShown');
    if (!hasShown) {
      setShow(true);
      sessionStorage.setItem('fogShown', 'true');
      
      document.body.style.overflow = 'hidden';
      
      const timer = setTimeout(() => {
        document.body.style.overflow = '';
        setShow(false);
      }, 3200);

      return () => {
        clearTimeout(timer);
        document.body.style.overflow = '';
      };
    }
  }, []);

  if (!show) return null;

  return (
    <>
      <div className="fog-intro" id="fogIntro">
        <div className="fog-left"></div>
        <div className="fog-right"></div>
      </div>
      <div className="fog-store-name" id="fogName">
        <h1>🌿 Pran's Pickle</h1>
        <p>Wild Flavours From The Jungle</p>
      </div>
    </>
  );
}
