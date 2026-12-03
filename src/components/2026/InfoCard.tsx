import React from 'react';
import type { InfoCardProps } from '../../types';

export const InfoCard: React.FC<InfoCardProps> = ({ emoji, icons, children }) => {
  return (
    <div className="info-card">
      <div className="info-card-emoji">
        {icons && icons.length > 0
          ? icons.map((src) => <img key={src} src={src} alt="" width="56" height="56" loading="lazy" />)
          : <span>{emoji}</span>}
      </div>
      <div className="info-card-content">
        {children}
      </div>
    </div>
  );
};

