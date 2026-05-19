import React, { useEffect, useState } from 'react';

export function ParallaxBackground() {
  const [scale, setScale] = useState(1);
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      const browserHeight = window.innerHeight;
      const maxScroll = document.body.scrollHeight - browserHeight || browserHeight;
      const scrollPercent = Math.min(currentScrollY / maxScroll, 1);
      
      const newScale = 1.0 + (scrollPercent * 0.8);
      
      requestAnimationFrame(() => {
        setScale(newScale);
        setScrollY(currentScrollY);
      });
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <div 
        className="parallax-bg" 
        style={{ transform: `scale(${scale})` }}
      />
      {/* Background canopy layer - slowest */}
      <div 
        className="fixed top-0 left-0 w-full h-full pointer-events-none z-[-18]"
        style={{ transform: `translateY(${scrollY * 0.1}px)` }}
      >
        <div className="absolute top-0 w-full h-64 bg-gradient-to-b from-[#1a2e1a]/80 to-transparent"></div>
      </div>
      
      {/* Midground tree trunks layer - medium */}
      <div 
        className="fixed top-0 left-0 w-full h-full pointer-events-none z-[-16]"
        style={{ transform: `translateY(${-scrollY * 0.2}px)` }}
      >
        <div className="absolute left-[10%] top-20 w-8 h-[120vh] bg-[#2d4a2d]/40 blur-[2px]"></div>
        <div className="absolute right-[20%] top-40 w-12 h-[120vh] bg-[#2d4a2d]/40 blur-[3px]"></div>
        <div className="absolute left-[60%] top-10 w-10 h-[120vh] bg-[#2d4a2d]/40 blur-[2px]"></div>
      </div>

      {/* Foreground dark jungle leaves - fastest (CSS shapes) */}
      <div 
        className="fixed top-0 left-0 w-full h-full pointer-events-none z-[-14]"
        style={{ transform: `translateY(${-scrollY * 0.5}px)` }}
      >
        <div className="absolute -top-10 -left-10 w-64 h-64 bg-[#0b1a0b] rounded-full blur-[10px] opacity-70"></div>
        <div className="absolute top-20 -right-20 w-80 h-80 bg-[#0b1a0b] rounded-full blur-[15px] opacity-60"></div>
        <div className="absolute bottom-40 -left-20 w-72 h-72 bg-[#0b1a0b] rounded-full blur-[12px] opacity-80"></div>
      </div>
      
      <div className="parallax-overlay" />
    </>
  );
}

export function Fog() {
  return (
    <div className="fog-container">
      <div className="fog-layer fog-layer-1" />
      <div className="fog-layer fog-layer-2" />
      <div className="fog-layer fog-layer-3" />
    </div>
  );
}

export function Birds() {
  // 6-8 birds
  const birds = Array.from({ length: 7 }).map((_, i) => {
    const randomHeight = Math.random() * 60 + 10; // 10% to 70% height
    const randomSpeed = Math.random() * 5 + 3; // 3s to 8s
    const randomDelay = Math.random() * -10; // start at random progress
    const randomSize = Math.random() * 10 + 10; // 10px to 20px
    
    return (
      <div 
        key={i} 
        className="bird" 
        style={{
          top: `${randomHeight}vh`,
          animationDuration: `${randomSpeed}s, 0.3s`,
          animationDelay: `${randomDelay}s, ${randomDelay}s`,
          fontSize: `${randomSize}px`
        }}
      >
        🐦‍⬛
      </div>
    );
  });

  return (
    <div className="birds-container">
      {birds}
    </div>
  );
}

export function Fireflies() {
  const fireflies = Array.from({ length: 40 }).map((_, i) => {
    const randomLeft = Math.random() * 100;
    const randomDelay = Math.random() * -15; // random start time
    const randomDuration = Math.random() * 10 + 10; // 10s to 20s
    
    return (
      <div 
        key={i} 
        className="firefly" 
        style={{
          left: `${randomLeft}vw`,
          animationDelay: `${randomDelay}s, ${randomDelay/2}s`,
          animationDuration: `${randomDuration}s, 2s`
        }}
      />
    );
  });

  return (
    <div className="fireflies-container">
      {fireflies}
    </div>
  );
}

export function EnvironmentEffects() {
  return (
    <>
      <ParallaxBackground />
      <Fog />
      <Birds />
      <Fireflies />
    </>
  );
}
