'use client';

import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const pmtaData = [
  { time: '08:00', sent: 120000, delivered: 118000, defer: 1500, bounce: 500 },
  { time: '10:00', sent: 150000, delivered: 145000, defer: 3000, bounce: 2000 },
  { time: '12:00', sent: 180000, delivered: 172000, defer: 5000, bounce: 3000 },
  { time: '14:00', sent: 200000, delivered: 190000, defer: 7000, bounce: 3000 },
  { time: '16:00', sent: 160000, delivered: 155000, defer: 3000, bounce: 2000 },
  { time: '18:00', sent: 100000, delivered: 98000, defer: 1000, bounce: 1000 },
];

export default function PMTAPage() {
  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Journaux PMTA (PowerMTA)</h1>
      <p className="text-muted mb-4">Analyse en temps réel des logs d'envoi SMTP (Aujourd'hui).</p>

      <div className="kpi-grid">
        <div className="glass-panel" style={{ borderLeft: '4px solid var(--accent-primary)' }}>
          <div className="text-muted text-sm mb-2">Envoyés</div>
          <div className="text-2xl font-bold">11.73 M</div>
        </div>
        <div className="glass-panel" style={{ borderLeft: '4px solid var(--accent-success)' }}>
          <div className="text-muted text-sm mb-2">Deliveries</div>
          <div className="text-2xl font-bold">10.62 M</div>
          <div className="text-success text-sm">90.5%</div>
        </div>
        <div className="glass-panel" style={{ borderLeft: '4px solid var(--accent-warning)' }}>
          <div className="text-muted text-sm mb-2">Defer (Retards)</div>
          <div className="text-2xl font-bold">812 K</div>
          <div className="text-warning text-sm">6.9%</div>
        </div>
        <div className="glass-panel" style={{ borderLeft: '4px solid var(--accent-danger)' }}>
          <div className="text-muted text-sm mb-2">Bounce (Rejets)</div>
          <div className="text-2xl font-bold">301 K</div>
          <div className="text-danger text-sm">2.6%</div>
        </div>
      </div>

      <div className="glass-panel">
        <h3 className="text-lg font-bold mb-4">Évolution intra-journalière</h3>
        <div style={{ height: '350px' }}>
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={pmtaData}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border-color)" />
              <XAxis dataKey="time" stroke="var(--text-muted)" fontSize={12} />
              <YAxis stroke="var(--text-muted)" fontSize={12} />
              <Tooltip contentStyle={{ backgroundColor: 'var(--bg-dark)', borderColor: 'var(--border-color)' }} />
              <Line type="monotone" dataKey="delivered" stroke="var(--accent-success)" strokeWidth={3} dot={false} name="Deliveries" />
              <Line type="monotone" dataKey="defer" stroke="var(--accent-warning)" strokeWidth={3} dot={false} name="Defer" />
              <Line type="monotone" dataKey="bounce" stroke="var(--accent-danger)" strokeWidth={3} dot={false} name="Bounce" />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
