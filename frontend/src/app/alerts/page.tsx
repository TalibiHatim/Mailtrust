'use client';

import React from 'react';

const alertData = [
  { severity: 'CRITICAL', title: 'Taux de plainte élevé', desc: 'Microsoft JMRP: 0.09% (Seuil: 0.08%)', time: 'Il y a 5 min' },
  { severity: 'WARNING', title: 'Spam-Traps détectés', desc: '15 hits aujourd\'hui (Seuil: 10)', time: 'Il y a 12 min' },
  { severity: 'WARNING', title: 'Score IP en baisse', desc: 'IP 203.0.113.45: 62/100 (Seuil: 70)', time: 'Il y a 18 min' },
  { severity: 'INFO', title: 'Warm-up en cours', desc: 'Domaine: exemple.com - Phase 2/5', time: 'Il y a 72 min' },
];

export default function AlertsPage() {
  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Alertes & Notifications</h1>
      
      <div className="glass-panel">
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          {alertData.map((alert, i) => (
            <div key={i} style={{ 
              padding: '16px', borderRadius: '8px', 
              borderLeft: `4px solid ${alert.severity === 'CRITICAL' ? 'var(--accent-danger)' : alert.severity === 'WARNING' ? 'var(--accent-warning)' : 'var(--accent-primary)'}`,
              backgroundColor: 'rgba(255, 255, 255, 0.03)'
            }}>
              <div className="flex justify-between items-center mb-2">
                <span className="font-bold" style={{ color: alert.severity === 'CRITICAL' ? 'var(--accent-danger)' : alert.severity === 'WARNING' ? 'var(--accent-warning)' : 'var(--accent-primary)'}}>
                  {alert.title}
                </span>
                <span className="text-sm text-muted">{alert.time}</span>
              </div>
              <p className="text-muted text-sm">{alert.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
