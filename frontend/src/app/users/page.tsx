'use client';

import React from 'react';

const usersData = [
  { name: 'Admin', role: 'Superviseur', email: 'admin@mailtrust.com', status: 'Actif' },
  { name: 'Analyste 1', role: 'Lecture Seule', email: 'analyste@mailtrust.com', status: 'Actif' },
  { name: 'Tech Ops', role: 'Ingénieur', email: 'ops@mailtrust.com', status: 'Inactif' },
];

export default function UsersPage() {
  return (
    <div>
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-2xl font-bold">Utilisateurs & Rôles</h1>
        <button style={{ background: 'var(--accent-primary)', color: 'white', border: 'none', padding: '8px 16px', borderRadius: '6px', cursor: 'pointer' }}>
          + Nouvel utilisateur
        </button>
      </div>

      <div className="glass-panel">
        <table style={{ width: '100%', textAlign: 'left', borderCollapse: 'collapse' }}>
          <thead>
            <tr className="text-muted text-sm" style={{ borderBottom: '1px solid var(--border-color)' }}>
              <th style={{ paddingBottom: '8px' }}>Nom</th>
              <th style={{ paddingBottom: '8px' }}>Email</th>
              <th style={{ paddingBottom: '8px' }}>Rôle</th>
              <th style={{ paddingBottom: '8px' }}>Statut</th>
            </tr>
          </thead>
          <tbody>
            {usersData.map((row, i) => (
              <tr key={i} style={{ borderBottom: '1px solid var(--border-color)' }}>
                <td style={{ padding: '12px 0' }} className="font-bold">{row.name}</td>
                <td style={{ padding: '12px 0' }} className="text-muted">{row.email}</td>
                <td style={{ padding: '12px 0' }}>{row.role}</td>
                <td style={{ padding: '12px 0' }}>
                  <span style={{ 
                      padding: '4px 8px', borderRadius: '4px', fontSize: '12px',
                      backgroundColor: row.status === 'Actif' ? 'rgba(16, 185, 129, 0.2)' : 'rgba(239, 68, 68, 0.2)',
                      color: row.status === 'Actif' ? 'var(--accent-success)' : 'var(--accent-danger)'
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
