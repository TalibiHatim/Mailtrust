'use client';

import React from 'react';

const dnsData = [
  { domain: 'exemple.com', type: 'SPF', record: 'v=spf1 ip4:203.0.113.45 -all', status: 'Valid' },
  { domain: 'exemple.com', type: 'DKIM', record: 'v=DKIM1; k=rsa; p=...', status: 'Valid' },
  { domain: 'exemple.com', type: 'DMARC', record: 'v=DMARC1; p=reject; rua=mailto:dmarc@mailtrust.com', status: 'Valid' },
  { domain: 'promo.exemple.com', type: 'SPF', record: 'v=spf1 a mx ~all', status: 'Warning' },
  { domain: 'promo.exemple.com', type: 'DMARC', record: 'Missing DMARC record', status: 'Error' },
];

export default function DNSPage() {
  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Monitoring DNS</h1>
      <p className="text-muted mb-4">Vérification continue de l'alignement SPF, DKIM, DMARC et des politiques associées.</p>

      <div className="glass-panel">
        <table style={{ width: '100%', textAlign: 'left', borderCollapse: 'collapse' }}>
          <thead>
            <tr className="text-muted text-sm" style={{ borderBottom: '1px solid var(--border-color)' }}>
              <th style={{ paddingBottom: '8px' }}>Domaine</th>
              <th style={{ paddingBottom: '8px' }}>Type</th>
              <th style={{ paddingBottom: '8px' }}>Valeur / Résultat</th>
              <th style={{ paddingBottom: '8px' }}>Statut</th>
            </tr>
          </thead>
          <tbody>
            {dnsData.map((row, i) => (
              <tr key={i} style={{ borderBottom: '1px solid var(--border-color)' }}>
                <td style={{ padding: '12px 0' }} className="font-bold">{row.domain}</td>
                <td style={{ padding: '12px 0' }}>{row.type}</td>
                <td style={{ padding: '12px 0' }} className="text-sm font-mono text-muted">{row.record}</td>
                <td style={{ padding: '12px 0' }}>
                  <span style={{ 
                      padding: '4px 8px', borderRadius: '4px', fontSize: '12px',
                      backgroundColor: row.status === 'Valid' ? 'rgba(16, 185, 129, 0.2)' : row.status === 'Warning' ? 'rgba(245, 158, 11, 0.2)' : 'rgba(239, 68, 68, 0.2)',
                      color: row.status === 'Valid' ? 'var(--accent-success)' : row.status === 'Warning' ? 'var(--accent-warning)' : 'var(--accent-danger)'
                    }}>
                      {row.status}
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
