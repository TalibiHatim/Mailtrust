'use client';

import React from 'react';

const inboxData = [
  { provider: 'Gmail', inbox: '92.1%', junk: '6.2%', missing: '1.1%', opens: '28.4%', score: 85 },
  { provider: 'Outlook.com', inbox: '89.3%', junk: '8.7%', missing: '1.6%', opens: '26.1%', score: 78 },
  { provider: 'Yahoo Mail', inbox: '86.7%', junk: '10.5%', missing: '2.1%', opens: '22.3%', score: 73 },
  { provider: 'La Poste', inbox: '83.2%', junk: '12.1%', missing: '4.1%', opens: '18.6%', score: 69 },
  { provider: 'AOL Mail', inbox: '81.5%', junk: '13.7%', missing: '4.3%', opens: '17.2%', score: 66 },
];

export default function InboxPlacementPage() {
  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Inbox Placement (Seeds multi-fournisseurs)</h1>
      <p className="text-muted mb-4">Analyse de la délivrabilité par messagerie via des boîtes de test.</p>

      <div className="glass-panel">
        <table style={{ width: '100%', textAlign: 'left', borderCollapse: 'collapse' }}>
          <thead>
            <tr className="text-muted text-sm" style={{ borderBottom: '1px solid var(--border-color)' }}>
              <th style={{ paddingBottom: '8px' }}>Fournisseur</th>
              <th style={{ paddingBottom: '8px' }}>Inbox</th>
              <th style={{ paddingBottom: '8px' }}>Junk/Spam</th>
              <th style={{ paddingBottom: '8px' }}>Missing/Bounce</th>
              <th style={{ paddingBottom: '8px' }}>Taux d'ouverture</th>
              <th style={{ paddingBottom: '8px' }}>Score IP</th>
            </tr>
          </thead>
          <tbody>
            {inboxData.map((row, i) => (
              <tr key={i} style={{ borderBottom: '1px solid var(--border-color)' }}>
                <td style={{ padding: '12px 0' }} className="font-bold">{row.provider}</td>
                <td style={{ padding: '12px 0' }} className="text-success font-bold">{row.inbox}</td>
                <td style={{ padding: '12px 0' }} className="text-warning">{row.junk}</td>
                <td style={{ padding: '12px 0' }} className="text-danger">{row.missing}</td>
                <td style={{ padding: '12px 0' }}>{row.opens}</td>
                <td style={{ padding: '12px 0' }}>
                  <span style={{ 
                      padding: '4px 8px', borderRadius: '4px', fontSize: '12px',
                      backgroundColor: row.score >= 80 ? 'rgba(16, 185, 129, 0.2)' : row.score >= 70 ? 'rgba(245, 158, 11, 0.2)' : 'rgba(239, 68, 68, 0.2)',
                      color: row.score >= 80 ? 'var(--accent-success)' : row.score >= 70 ? 'var(--accent-warning)' : 'var(--accent-danger)'
                    }}>
                      {row.score}
                    </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
