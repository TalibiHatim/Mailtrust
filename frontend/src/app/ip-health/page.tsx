'use client';

import React from 'react';

const ipData = [
  { ip: '203.0.113.45', score: 62, trend: 'down', status: 'Warm-up', factors: 'Plaintes, Spam-Traps' },
  { ip: '198.51.100.23', score: 74, trend: 'stable', status: 'Active', factors: 'Defer rate, Engagement' },
  { ip: '192.0.2.10', score: 85, trend: 'up', status: 'Active', factors: 'Engagement, Inbox rate' },
  { ip: '198.51.100.77', score: 91, trend: 'up', status: 'Active', factors: 'Bonne réputation' },
];

export default function IPHealthPage() {
  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Santé des Adresses IP</h1>
      
      <div className="glass-panel mb-4">
        <h3 className="text-lg font-bold mb-4">Scores de réputation (0-100)</h3>
        <table style={{ width: '100%', textAlign: 'left', borderCollapse: 'collapse' }}>
          <thead>
            <tr className="text-muted text-sm" style={{ borderBottom: '1px solid var(--border-color)' }}>
              <th style={{ paddingBottom: '8px' }}>IP</th>
              <th style={{ paddingBottom: '8px' }}>Score Global</th>
              <th style={{ paddingBottom: '8px' }}>Statut</th>
              <th style={{ paddingBottom: '8px' }}>Facteurs principaux</th>
            </tr>
          </thead>
          <tbody>
            {ipData.map((row, i) => (
              <tr key={i} style={{ borderBottom: '1px solid var(--border-color)' }}>
                <td style={{ padding: '12px 0' }} className="font-bold">{row.ip}</td>
                <td style={{ padding: '12px 0' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <span className={row.score > 80 ? 'text-success font-bold' : row.score > 65 ? 'text-warning font-bold' : 'text-danger font-bold'}>
                      {row.score}
                    </span>
                    <span style={{ fontSize: '12px' }}>
                      {row.trend === 'up' ? '↑' : row.trend === 'down' ? '↓' : '→'}
                    </span>
                  </div>
                </td>
                <td style={{ padding: '12px 0' }}>
                  <span style={{ 
                      padding: '4px 8px', borderRadius: '4px', fontSize: '12px',
                      backgroundColor: row.status === 'Active' ? 'rgba(16, 185, 129, 0.2)' : 'rgba(59, 130, 246, 0.2)',
                      color: row.status === 'Active' ? 'var(--accent-success)' : 'var(--accent-primary)'
                    }}>
                      {row.status}
                    </span>
                </td>
                <td style={{ padding: '12px 0' }} className="text-muted">{row.factors}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
