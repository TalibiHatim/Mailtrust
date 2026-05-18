'use client';

import React from 'react';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer
} from 'recharts';

const sndsData = [
  { ip: '203.0.113.45', status: 'Blocked', trap_hits: 120, volume: 15000 },
  { ip: '198.51.100.23', status: 'Normal', trap_hits: 2, volume: 450000 },
  { ip: '192.0.2.10', status: 'Normal', trap_hits: 0, volume: 800000 },
  { ip: '198.51.100.77', status: 'Mitigated', trap_hits: 45, volume: 120000 },
];

const historyData = [
  { date: '20/05', traps: 15 },
  { date: '21/05', traps: 18 },
  { date: '22/05', traps: 12 },
  { date: '23/05', traps: 25 },
  { date: '24/05', traps: 10 },
  { date: '25/05', traps: 5 },
  { date: '26/05', traps: 15 },
];

export default function SNDSPage() {
  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Ingestion SNDS (Microsoft)</h1>
      <p className="text-muted mb-4">Analyse de la réputation des IPs sur le réseau Microsoft.</p>

      <div className="dashboard-grid" style={{ padding: 0 }}>
        <div className="glass-panel" style={{ gridColumn: 'span 2' }}>
          <h3 className="text-lg font-bold mb-4">Évolution des Spam-Traps</h3>
          <div style={{ height: '300px' }}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={historyData}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border-color)" />
                <XAxis dataKey="date" stroke="var(--text-muted)" fontSize={12} />
                <YAxis stroke="var(--text-muted)" fontSize={12} />
                <Tooltip contentStyle={{ backgroundColor: 'var(--bg-dark)', borderColor: 'var(--border-color)' }} />
                <Bar dataKey="traps" fill="var(--accent-danger)" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="glass-panel" style={{ gridColumn: 'span 2' }}>
          <h3 className="text-lg font-bold mb-4">Détail par IP (Dernières 24h)</h3>
          <table style={{ width: '100%', textAlign: 'left', borderCollapse: 'collapse' }}>
            <thead>
              <tr className="text-muted text-sm" style={{ borderBottom: '1px solid var(--border-color)' }}>
                <th style={{ paddingBottom: '8px' }}>Adresse IP</th>
                <th style={{ paddingBottom: '8px' }}>Volume SNDS</th>
                <th style={{ paddingBottom: '8px' }}>Spam-Traps</th>
                <th style={{ paddingBottom: '8px' }}>Statut JMRP</th>
              </tr>
            </thead>
            <tbody>
              {sndsData.map((row, i) => (
                <tr key={i} style={{ borderBottom: '1px solid var(--border-color)' }}>
                  <td style={{ padding: '12px 0' }} className="font-bold">{row.ip}</td>
                  <td style={{ padding: '12px 0' }}>{row.volume.toLocaleString()}</td>
                  <td style={{ padding: '12px 0' }} className={row.trap_hits > 10 ? 'text-danger font-bold' : ''}>{row.trap_hits}</td>
                  <td style={{ padding: '12px 0' }}>
                    <span style={{
                      padding: '4px 8px', borderRadius: '4px', fontSize: '12px',
                      backgroundColor: row.status === 'Normal' ? 'rgba(16, 185, 129, 0.2)' : row.status === 'Blocked' ? 'rgba(239, 68, 68, 0.2)' : 'rgba(245, 158, 11, 0.2)',
                      color: row.status === 'Normal' ? 'var(--accent-success)' : row.status === 'Blocked' ? 'var(--accent-danger)' : 'var(--accent-warning)'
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
    </div>
  );
}
