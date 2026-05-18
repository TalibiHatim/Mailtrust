'use client';

import React from 'react';

const fblData = [
  { domain: 'exemple.com', provider: 'Yahoo', reason: 'abuse', count: 43, rate: '0.13%' },
  { domain: 'promo.exemple.com', provider: 'Microsoft', reason: 'abuse', count: 120, rate: '0.24%' },
  { domain: 'transaction.exemple.com', provider: 'La Poste', reason: 'abuse', count: 2, rate: '0.01%' },
  { domain: 'exemple.com', provider: 'AOL', reason: 'abuse', count: 21, rate: '0.12%' },
];

export default function ComplaintsPage() {
  return (
    <div>
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-2xl font-bold">Plaintes FBL (ARF)</h1>
        <button style={{ background: 'var(--accent-primary)', color: 'white', border: 'none', padding: '8px 16px', borderRadius: '6px', cursor: 'pointer' }}>
          Exporter le rapport
        </button>
      </div>
      <p className="text-muted mb-4">Analyse des rapports Abuse Reporting Format (ARF) reçus via les Feedback Loops.</p>

      <div className="kpi-grid">
        <div className="glass-panel">
          <div className="text-muted text-sm mb-2">Total des plaintes (7j)</div>
          <div className="text-2xl font-bold">1,245</div>
        </div>
        <div className="glass-panel">
          <div className="text-muted text-sm mb-2">Taux moyen FBL</div>
          <div className="text-2xl font-bold text-warning">0.14%</div>
        </div>
      </div>

      <div className="glass-panel">
        <h3 className="text-lg font-bold mb-4">Détail des plaintes par domaine et fournisseur</h3>
        <table style={{ width: '100%', textAlign: 'left', borderCollapse: 'collapse' }}>
          <thead>
            <tr className="text-muted text-sm" style={{ borderBottom: '1px solid var(--border-color)' }}>
              <th style={{ paddingBottom: '8px' }}>Domaine</th>
              <th style={{ paddingBottom: '8px' }}>Fournisseur (FBL)</th>
              <th style={{ paddingBottom: '8px' }}>Type (ARF)</th>
              <th style={{ paddingBottom: '8px' }}>Volumétrie</th>
              <th style={{ paddingBottom: '8px' }}>Taux d'abus</th>
            </tr>
          </thead>
          <tbody>
            {fblData.map((row, i) => (
              <tr key={i} style={{ borderBottom: '1px solid var(--border-color)' }}>
                <td style={{ padding: '12px 0' }} className="font-bold">{row.domain}</td>
                <td style={{ padding: '12px 0' }}>{row.provider}</td>
                <td style={{ padding: '12px 0' }} className="text-muted">{row.reason}</td>
                <td style={{ padding: '12px 0' }}>{row.count}</td>
                <td style={{ padding: '12px 0' }} className={parseFloat(row.rate) > 0.1 ? 'text-warning font-bold' : 'text-success'}>
                  {row.rate}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
