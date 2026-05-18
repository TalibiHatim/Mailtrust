'use client';

import React from 'react';

const auditData = [
  { action: 'Modification seuil d\'alerte', user: 'Admin', date: '26/05/2026 14:32' },
  { action: 'Override manuel quota IP 203.0.113.45', user: 'Admin', date: '26/05/2026 13:15' },
  { action: 'Export rapport FBL', user: 'Admin', date: '26/05/2026 12:01' },
  { action: 'Connexion utilisateur', user: 'Admin', date: '26/05/2026 09:47' },
];

export default function AuditPage() {
  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Audit & Traçabilité</h1>
      <p className="text-muted mb-4">Journal immuable de toutes les actions effectuées sur la plateforme.</p>

      <div className="glass-panel">
        <table style={{ width: '100%', textAlign: 'left', borderCollapse: 'collapse' }}>
          <thead>
            <tr className="text-muted text-sm" style={{ borderBottom: '1px solid var(--border-color)' }}>
              <th style={{ paddingBottom: '8px' }}>Date & Heure</th>
              <th style={{ paddingBottom: '8px' }}>Action</th>
              <th style={{ paddingBottom: '8px' }}>Utilisateur</th>
            </tr>
          </thead>
          <tbody>
            {auditData.map((row, i) => (
              <tr key={i} style={{ borderBottom: '1px solid var(--border-color)' }}>
                <td style={{ padding: '12px 0' }} className="text-muted">{row.date}</td>
                <td style={{ padding: '12px 0' }} className="font-bold">{row.action}</td>
                <td style={{ padding: '12px 0' }}>{row.user}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
