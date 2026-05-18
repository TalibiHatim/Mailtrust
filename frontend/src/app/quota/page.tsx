'use client';

import React from 'react';

export default function QuotaPage() {
  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Calculateur de quota d'envoi adaptatif</h1>
      <p className="text-muted mb-4">Limitation intelligente des volumes basée sur la réputation dynamique.</p>

      <div className="dashboard-grid" style={{ padding: 0 }}>
        <div className="glass-panel">
          <h3 className="text-lg font-bold mb-4">Facteurs pris en compte</h3>
          <ul style={{ listStyle: 'none', padding: 0, display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <li className="flex justify-between items-center" style={{ borderBottom: '1px solid var(--border-color)', paddingBottom: '8px' }}>
              <span className="text-muted">Réputation (SNDS & FBL)</span>
              <span className="text-success font-bold">35% Poids</span>
            </li>
            <li className="flex justify-between items-center" style={{ borderBottom: '1px solid var(--border-color)', paddingBottom: '8px' }}>
              <span className="text-muted">Engagement (Ouv. / Clics)</span>
              <span className="text-success font-bold">25% Poids</span>
            </li>
            <li className="flex justify-between items-center" style={{ borderBottom: '1px solid var(--border-color)', paddingBottom: '8px' }}>
              <span className="text-muted">Conformité (DNS / DMARC)</span>
              <span className="text-success font-bold">20% Poids</span>
            </li>
            <li className="flex justify-between items-center" style={{ borderBottom: '1px solid var(--border-color)', paddingBottom: '8px' }}>
              <span className="text-muted">Historique d'envoi</span>
              <span className="text-primary font-bold">10% Poids</span>
            </li>
            <li className="flex justify-between items-center">
              <span className="text-muted">Phase de warm-up IP</span>
              <span className="text-primary font-bold">10% Poids</span>
            </li>
          </ul>
        </div>

        <div className="glass-panel" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center' }}>
          <div className="text-muted mb-2">Quota recommandé actuel</div>
          <div className="text-4xl font-bold mb-4">3.25 M <span className="text-lg font-normal text-muted">/ heure</span></div>
          
          <div style={{ width: '100%', marginBottom: '24px' }}>
            <div className="flex justify-between text-sm mb-1">
              <span className="text-muted">Plage sûre</span>
              <span className="font-bold">2.60 M - 3.80 M / heure</span>
            </div>
            <div style={{ width: '100%', height: '8px', background: 'var(--border-color)', borderRadius: '4px', overflow: 'hidden' }}>
              <div style={{ width: '65%', height: '100%', background: 'var(--accent-primary)' }}></div>
            </div>
          </div>

          <div className="text-success font-bold mb-4">+12.4% <span className="text-muted font-normal">Variation vs hier</span></div>

          <button style={{ background: 'var(--panel-bg)', border: '1px solid var(--border-color)', color: 'white', padding: '10px 20px', borderRadius: '6px', cursor: 'pointer', width: '100%' }}>
            Forcer un override manuel (Admin)
          </button>
        </div>
      </div>
    </div>
  );
}
