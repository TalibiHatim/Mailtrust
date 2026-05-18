'use client';

import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';

const historyData = [
  { date: '20/05', plainte: 0.12, inbox: 92, score: 75, defer: 5 },
  { date: '21/05', plainte: 0.11, inbox: 93, score: 76, defer: 4.5 },
  { date: '22/05', plainte: 0.15, inbox: 88, score: 70, defer: 8 },
  { date: '23/05', plainte: 0.10, inbox: 94, score: 78, defer: 4 },
  { date: '24/05', plainte: 0.09, inbox: 95, score: 80, defer: 3.5 },
  { date: '25/05', plainte: 0.08, inbox: 96, score: 82, defer: 3 },
  { date: '26/05', plainte: 0.12, inbox: 92.1, score: 78, defer: 6.9 },
];

export default function HistoryPage() {
  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Historique des indicateurs clés</h1>
      <p className="text-muted mb-4">Tendances macro sur les 7 derniers jours.</p>

      <div className="glass-panel" style={{ height: '500px' }}>
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={historyData}>
            <CartesianGrid strokeDasharray="3 3" stroke="var(--border-color)" />
            <XAxis dataKey="date" stroke="var(--text-muted)" />
            <YAxis yAxisId="left" stroke="var(--text-muted)" />
            <YAxis yAxisId="right" orientation="right" stroke="var(--text-muted)" />
            <Tooltip contentStyle={{ backgroundColor: 'var(--bg-dark)', borderColor: 'var(--border-color)' }} />
            <Legend />
            <Line yAxisId="right" type="monotone" dataKey="plainte" stroke="#8b5cf6" name="Taux de plainte (%)" strokeWidth={2} />
            <Line yAxisId="left" type="monotone" dataKey="inbox" stroke="var(--accent-success)" name="Inbox Placement (%)" strokeWidth={2} />
            <Line yAxisId="left" type="monotone" dataKey="score" stroke="var(--accent-primary)" name="Score IP moyen" strokeWidth={2} />
            <Line yAxisId="right" type="monotone" dataKey="defer" stroke="var(--accent-warning)" name="Defer rate (%)" strokeWidth={2} />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
