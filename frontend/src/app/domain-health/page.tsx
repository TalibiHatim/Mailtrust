'use client';

import React from 'react';

const domainData = [
  { domain: 'exemple.com', score: 81, trend: 'up', spf: 'Pass', dkim: 'Pass', dmarc: 'Pass' },
  { domain: 'news.exemple.com', score: 76, trend: 'stable', spf: 'Pass', dkim: 'Pass', dmarc: 'Pass' },
  { domain: 'promo.exemple.com', score: 63, trend: 'down', spf: 'Pass', dkim: 'Fail', dmarc: 'Quarantine' },
  { domain: 'transaction.exemple.com', score: 92, trend: 'up', spf: 'Pass', dkim: 'Pass', dmarc: 'Reject' },
];

export default function DomainHealthPage() {
  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Santé et Réputation des Domaines</h1>
      
      <div className="glass-panel mb-4">
        <h3 className="text-lg font-bold mb-4">Score de réputation (0-100) et Authentification</h3>
        <table style={{ width: '100%', textAlign: 'left', borderCollapse: 'collapse' }}>
          <thead>
            <tr className="text-muted text-sm" style={{ borderBottom: '1px solid var(--border-color)' }}>
              <th style={{ paddingBottom: '8px' }}>Domaine</th>
              <th style={{ paddingBottom: '8px' }}>Score Global</th>
              <th style={{ paddingBottom: '8px' }}>SPF</th>
              <th style={{ paddingBottom: '8px' }}>DKIM</th>
              <th style={{ paddingBottom: '8px' }}>DMARC</th>
            </tr>
          </thead>
          <tbody>
            {domainData.map((row, i) => (
              <tr key={i} style={{ borderBottom: '1px solid var(--border-color)' }}>
                <td style={{ padding: '12px 0' }} className="font-bold">{row.domain}</td>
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
                <td style={{ padding: '12px 0' }} className={row.spf === 'Pass' ? 'text-success' : 'text-danger'}>{row.spf}</td>
                <td style={{ padding: '12px 0' }} className={row.dkim === 'Pass' ? 'text-success' : 'text-danger'}>{row.dkim}</td>
                <td style={{ padding: '12px 0' }}>{row.dmarc}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
