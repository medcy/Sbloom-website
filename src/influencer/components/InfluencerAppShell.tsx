import React from 'react';
import '@inf/influencer.css';

export function InfluencerAppShell({ children }: { children: React.ReactNode }) {
  return <div className="inf-app">{children}</div>;
}
