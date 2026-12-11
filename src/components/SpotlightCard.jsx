import React, { useRef } from 'react';
import './SpotlightCard.css';

export default function SpotlightCard({ children, className = '', spotlightColor = 'rgba(116, 165, 255, 0.22)' }) {
  const cardRef = useRef(null);

  const moveSpotlight = (event) => {
    const bounds = cardRef.current?.getBoundingClientRect();
    if (!bounds) return;
    cardRef.current.style.setProperty('--spotlight-x', `${event.clientX - bounds.left}px`);
    cardRef.current.style.setProperty('--spotlight-y', `${event.clientY - bounds.top}px`);
  };

  return (
    <div
      ref={cardRef}
      className={`spotlight-card ${className}`.trim()}
      style={{ '--spotlight-color': spotlightColor }}
      onPointerMove={moveSpotlight}
      onPointerLeave={(event) => {
        event.currentTarget.style.removeProperty('--spotlight-x');
        event.currentTarget.style.removeProperty('--spotlight-y');
      }}
    >
      <div className="spotlight-card__content">{children}</div>
    </div>
  );
}
