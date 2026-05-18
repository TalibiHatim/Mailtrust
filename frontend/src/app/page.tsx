'use client';

import React from 'react';
import { 
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  BarChart, Bar, PieChart, Pie, Cell, Legend
} from 'recharts';
import { Bell, FileText, Shield, Target, Activity } from 'lucide-react';

// --- MOCK DATA ---
const volumeData = [
  { date: '20/05', volume: 10 }, { date: '21/05', volume: 11 }, { date: '22/05', volume: 9 },
  { date: '23/05', volume: 12 }, { date: '24/05', volume: 13 }, { date: '25/05', volume: 14 },
  { date: '26/05', volume: 12.84 },
];

const pieData = [
  { name: 'Deliveries', value: 92.3, color: '#10b981' },
  { name: 'Soft Bounce', value: 3.7, color: '#f59e0b' },
  { name: 'Hard Bounce', value: 2.4, color: '#ef4444' },
  { name: 'Plaintes', value: 0.12, color: '#8b5cf6' },
];

const complaintData = [
  { provider: 'Microsoft (JMRP)', count: 156, rate: 0.09 },
  { provider: 'Yahoo', count: 43, rate: 0.13 },
  { provider: 'AOL', count: 21, rate: 0.12 },
  { provider: 'La Poste', count: 17, rate: 0.11 },
];

const inboxData = [
  { provider: 'Gmail', inbox: '92.1%', junk: '6.2%', missing: '1.1%', score: 85 },
  { provider: 'Outlook.com', inbox: '89.3%', junk: '8.7%', missing: '1.6%', score: 78 },
  { provider: 'Yahoo Mail', inbox: '86.7%', junk: '10.5%', missing: '2.1%', score: 73 },
];

const pmtaData = [
  { date: '20/05', delivered: 90, defer: 5, bounce: 2 },
  { date: '21/05', delivered: 92, defer: 4, bounce: 2 },
  { date: '22/05', delivered: 88, defer: 8, bounce: 3 },
  { date: '23/05', delivered: 94, defer: 4, bounce: 1 },
  { date: '24/05', delivered: 95, defer: 3, bounce: 1 },
  { date: '25/05', delivered: 96, defer: 3, bounce: 1 },
  { date: '26/05', delivered: 90.5, defer: 6.9, bounce: 2.6 },
];

const historyData = [
  { date: '20/05', plainte: 0.12, inbox: 92, score: 75, defer: 5 },
  { date: '21/05', plainte: 0.11, inbox: 93, score: 76, defer: 4.5 },
  { date: '22/05', plainte: 0.15, inbox: 88, score: 70, defer: 8 },
  { date: '23/05', plainte: 0.10, inbox: 94, score: 78, defer: 4 },
  { date: '24/05', plainte: 0.09, inbox: 95, score: 80, defer: 3.5 },
  { date: '25/05', plainte: 0.08, inbox: 96, score: 82, defer: 3 },
  { date: '26/05', plainte: 0.12, inbox: 92.1, score: 78, defer: 6.9 },
];

const ipData = [
  { ip: '203.0.113.45', score: 62, trend: 'down', factors: 'Plaintes, Spam-Traps' },
  { ip: '198.51.100.23', score: 74, trend: 'stable', factors: 'Defer rate, Engagement' },
  { ip: '192.0.2.10', score: 85, trend: 'up', factors: 'Engagement, Inbox rate' },
];

const domainData = [
  { domain: 'exemple.com', score: 81, trend: 'up', factors: 'Engagement, Conformité' },
  { domain: 'news.exemple.com', score: 76, trend: 'stable', factors: 'Plaintes, Defer rate' },
];

const alertData = [
  { severity: 'CRITICAL', title: 'Taux de plainte élevé', desc: 'Microsoft JMRP: 0.09%', time: '5 min' },
  { severity: 'WARNING', title: 'Spam-Traps détectés', desc: '15 hits aujourd\'hui', time: '12 min' },
  { severity: 'WARNING', title: 'Score IP en baisse', desc: 'IP 203.0.113.45: 62/100', time: '18 min' },
];

const auditData = [
  { action: 'Modification seuil d\'alerte', user: 'Admin', date: '14:32' },
  { action: 'Override manuel quota IP', user: 'Admin', date: '13:15' },
  { action: 'Export rapport FBL', user: 'Admin', date: '12:01' },
];

export default function DashboardPage() {
  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Vue d'ensemble <span className="text-sm text-success font-normal">• En temps réel</span></h1>
        <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
          <Bell size={20} className="text-muted" />
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <div style={{ width: '32px', height: '32px', borderRadius: '16px', background: 'var(--accent-primary)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold' }}>A</div>
            <div>
              <div className="text-sm font-bold">Admin</div>
              <div className="text-xs text-muted">Superviseur</div>
            </div>
          </div>
        </div>
      </div>

      {/* TOP KPIs */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: '16px', marginBottom: '24px' }}>
        <div className="glass-panel" style={{ padding: '16px' }}>
          <div className="text-muted text-xs mb-1">Volume SNDS (aujourd'hui)</div>
          <div className="text-xl font-bold">12.84 M</div>
          <div className="text-success text-xs">+8.7% vs hier</div>
        </div>
        <div className="glass-panel" style={{ padding: '16px' }}>
          <div className="text-muted text-xs mb-1">Taux de plaintes (FBL)</div>
          <div className="text-xl font-bold">0.12%</div>
          <div className="text-success text-xs">-0.03 pp vs hier</div>
        </div>
        <div className="glass-panel" style={{ padding: '16px' }}>
          <div className="text-muted text-xs mb-1">Hits Spam-Traps</div>
          <div className="text-xl font-bold">15</div>
          <div className="text-warning text-xs">+11 vs hier</div>
        </div>
        <div className="glass-panel" style={{ padding: '16px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <div className="text-muted text-xs mb-1">Score IP moyen</div>
            <div className="text-xl font-bold">78 <span className="text-xs text-muted font-normal">/100</span></div>
            <div className="text-success text-xs">+5 pts vs hier</div>
          </div>
          <div style={{ width: '40px', height: '40px', borderRadius: '20px', border: '3px solid var(--accent-success)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold', color: 'var(--accent-success)' }}>78</div>
        </div>
        <div className="glass-panel" style={{ padding: '16px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <div className="text-muted text-xs mb-1">Quota autorisé moyen</div>
            <div className="text-xl font-bold">81 <span className="text-xs text-muted font-normal">/100</span></div>
            <div className="text-success text-xs">+12.4% vs hier</div>
          </div>
          <div style={{ width: '40px', height: '40px', borderRadius: '20px', border: '3px solid var(--accent-success)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold', color: 'var(--accent-success)' }}>81</div>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '3fr 1fr', gap: '24px' }}>
        
        {/* MAIN COLUMN */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
          
          {/* ROW 1: SNDS & FBL */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px' }}>
            <div className="glass-panel" style={{ padding: '16px' }}>
              <div className="flex justify-between items-center mb-4">
                <h3 className="font-bold text-sm">Ingestion des données SNDS</h3>
                <a href="/snds" className="text-xs text-primary" style={{ color: 'var(--accent-primary)', textDecoration: 'none' }}>Détails</a>
              </div>
              <div style={{ display: 'flex', gap: '16px', height: '140px' }}>
                <div style={{ width: '40%' }}>
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie data={pieData} innerRadius={40} outerRadius={60} paddingAngle={5} dataKey="value">
                        {pieData.map((entry, index) => <Cell key={`cell-${index}`} fill={entry.color} />)}
                      </Pie>
                      <Tooltip />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
                <div style={{ width: '60%' }}>
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={volumeData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="var(--border-color)" vertical={false} />
                      <XAxis dataKey="date" stroke="var(--text-muted)" fontSize={10} tickLine={false} axisLine={false} />
                      <Tooltip contentStyle={{ backgroundColor: 'var(--bg-dark)', borderColor: 'var(--border-color)' }} />
                      <Bar dataKey="volume" fill="var(--accent-primary)" radius={[2, 2, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>

            <div className="glass-panel" style={{ padding: '16px' }}>
              <div className="flex justify-between items-center mb-4">
                <h3 className="font-bold text-sm">Plaintes FBL (ARF)</h3>
                <a href="/complaints" className="text-xs text-primary" style={{ color: 'var(--accent-primary)', textDecoration: 'none' }}>Détails</a>
              </div>
              <table style={{ width: '100%', textAlign: 'left', borderCollapse: 'collapse', fontSize: '12px' }}>
                <thead>
                  <tr className="text-muted" style={{ borderBottom: '1px solid var(--border-color)' }}>
                    <th style={{ paddingBottom: '4px' }}>Fournisseur</th>
                    <th style={{ paddingBottom: '4px' }}>Plaintes</th>
                    <th style={{ paddingBottom: '4px' }}>Taux</th>
                  </tr>
                </thead>
                <tbody>
                  {complaintData.map((row, i) => (
                    <tr key={i} style={{ borderBottom: '1px solid var(--border-color)' }}>
                      <td style={{ padding: '8px 0' }}>{row.provider}</td>
                      <td style={{ padding: '8px 0' }}>{row.count}</td>
                      <td style={{ padding: '8px 0' }}>{row.rate}%</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* ROW 2: Inbox & PMTA */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px' }}>
            <div className="glass-panel" style={{ padding: '16px' }}>
              <div className="flex justify-between items-center mb-4">
                <h3 className="font-bold text-sm">Inbox Placement</h3>
                <a href="/inbox-placement" className="text-xs text-primary" style={{ color: 'var(--accent-primary)', textDecoration: 'none' }}>Détails</a>
              </div>
              <table style={{ width: '100%', textAlign: 'left', borderCollapse: 'collapse', fontSize: '12px' }}>
                <thead>
                  <tr className="text-muted" style={{ borderBottom: '1px solid var(--border-color)' }}>
                    <th style={{ paddingBottom: '4px' }}>Fournisseur</th>
                    <th style={{ paddingBottom: '4px' }}>Inbox</th>
                    <th style={{ paddingBottom: '4px' }}>Junk</th>
                    <th style={{ paddingBottom: '4px' }}>Score</th>
                  </tr>
                </thead>
                <tbody>
                  {inboxData.map((row, i) => (
                    <tr key={i} style={{ borderBottom: '1px solid var(--border-color)' }}>
                      <td style={{ padding: '8px 0' }}>{row.provider}</td>
                      <td style={{ padding: '8px 0' }} className="text-success font-bold">{row.inbox}</td>
                      <td style={{ padding: '8px 0' }} className="text-warning">{row.junk}</td>
                      <td style={{ padding: '8px 0' }}>
                        <span style={{ padding: '2px 6px', borderRadius: '4px', backgroundColor: 'rgba(16, 185, 129, 0.2)', color: 'var(--accent-success)' }}>{row.score}</span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="glass-panel" style={{ padding: '16px' }}>
              <div className="flex justify-between items-center mb-4">
                <h3 className="font-bold text-sm">Journaux PMTA</h3>
                <a href="/pmta-logs" className="text-xs text-primary" style={{ color: 'var(--accent-primary)', textDecoration: 'none' }}>Détails</a>
              </div>
              <div style={{ display: 'flex', gap: '16px', marginBottom: '16px' }}>
                <div>
                  <div className="text-xs text-muted">Envoyés</div>
                  <div className="text-sm font-bold text-primary" style={{ color: 'var(--accent-primary)' }}>11.73 M</div>
                </div>
                <div>
                  <div className="text-xs text-muted">Deliveries</div>
                  <div className="text-sm font-bold text-success">10.62 M</div>
                </div>
                <div>
                  <div className="text-xs text-muted">Defer</div>
                  <div className="text-sm font-bold text-warning">812 K</div>
                </div>
                <div>
                  <div className="text-xs text-muted">Bounce</div>
                  <div className="text-sm font-bold text-danger">301 K</div>
                </div>
              </div>
              <div style={{ height: '80px' }}>
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={pmtaData}>
                    <Tooltip contentStyle={{ backgroundColor: 'var(--bg-dark)', borderColor: 'var(--border-color)' }} />
                    <Line type="monotone" dataKey="delivered" stroke="var(--accent-success)" strokeWidth={2} dot={false} />
                    <Line type="monotone" dataKey="defer" stroke="var(--accent-warning)" strokeWidth={2} dot={false} />
                    <Line type="monotone" dataKey="bounce" stroke="var(--accent-danger)" strokeWidth={2} dot={false} />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>

          {/* ROW 3: Scores & Quota */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px' }}>
            <div className="glass-panel" style={{ padding: '16px' }}>
              <div className="flex justify-between items-center mb-4">
                <h3 className="font-bold text-sm">Scores de réputation</h3>
                <a href="/domain-health" className="text-xs text-primary" style={{ color: 'var(--accent-primary)', textDecoration: 'none' }}>Détails</a>
              </div>
              <div className="text-xs font-bold text-muted mb-2">Adresses IP</div>
              <table style={{ width: '100%', textAlign: 'left', borderCollapse: 'collapse', fontSize: '12px', marginBottom: '16px' }}>
                <tbody>
                  {ipData.map((row, i) => (
                    <tr key={i} style={{ borderBottom: '1px solid var(--border-color)' }}>
                      <td style={{ padding: '6px 0' }}>{row.ip}</td>
                      <td style={{ padding: '6px 0' }} className={row.score > 80 ? 'text-success' : 'text-warning'}>{row.score}</td>
                      <td style={{ padding: '6px 0' }}>{row.trend === 'up' ? '↑' : row.trend === 'down' ? '↓' : '→'}</td>
                      <td style={{ padding: '6px 0' }} className="text-muted">{row.factors}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <div className="text-xs font-bold text-muted mb-2">Domaines</div>
              <table style={{ width: '100%', textAlign: 'left', borderCollapse: 'collapse', fontSize: '12px' }}>
                <tbody>
                  {domainData.map((row, i) => (
                    <tr key={i} style={{ borderBottom: '1px solid var(--border-color)' }}>
                      <td style={{ padding: '6px 0' }}>{row.domain}</td>
                      <td style={{ padding: '6px 0' }} className={row.score > 80 ? 'text-success' : 'text-warning'}>{row.score}</td>
                      <td style={{ padding: '6px 0' }}>{row.trend === 'up' ? '↑' : row.trend === 'down' ? '↓' : '→'}</td>
                      <td style={{ padding: '6px 0' }} className="text-muted">{row.factors}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="glass-panel" style={{ padding: '16px' }}>
              <div className="flex justify-between items-center mb-4">
                <h3 className="font-bold text-sm">Calculateur de quota</h3>
                <a href="/quota" className="text-xs text-primary" style={{ color: 'var(--accent-primary)', textDecoration: 'none' }}>Détails</a>
              </div>
              <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
                <div style={{ flex: 1 }}>
                  <div className="text-xs text-muted mb-2 flex justify-between"><span>Réputation</span> <span className="text-success">35%</span></div>
                  <div className="text-xs text-muted mb-2 flex justify-between"><span>Engagement</span> <span className="text-success">25%</span></div>
                  <div className="text-xs text-muted mb-2 flex justify-between"><span>Conformité</span> <span className="text-success">20%</span></div>
                  <div className="text-xs text-muted mb-2 flex justify-between"><span>Historique</span> <span className="text-primary" style={{ color: 'var(--accent-primary)' }}>10%</span></div>
                </div>
                <div style={{ flex: 1, textAlign: 'center', background: 'var(--bg-dark)', padding: '16px', borderRadius: '8px' }}>
                  <div className="text-xs text-muted mb-1">Quota recommandé</div>
                  <div className="text-xl font-bold">3.25 M <span className="text-xs text-muted font-normal">/ heure</span></div>
                  <div className="text-success text-xs mt-2">+12.4% variation</div>
                </div>
              </div>
            </div>
          </div>

          {/* ROW 4: History */}
          <div className="glass-panel" style={{ padding: '16px' }}>
            <div className="flex justify-between items-center mb-4">
              <h3 className="font-bold text-sm">Historique des indicateurs clés (7 jours)</h3>
            </div>
            <div style={{ height: '200px' }}>
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={historyData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--border-color)" vertical={false} />
                  <XAxis dataKey="date" stroke="var(--text-muted)" fontSize={10} tickLine={false} axisLine={false} />
                  <YAxis yAxisId="left" stroke="var(--text-muted)" fontSize={10} tickLine={false} axisLine={false} />
                  <YAxis yAxisId="right" orientation="right" stroke="var(--text-muted)" fontSize={10} tickLine={false} axisLine={false} />
                  <Tooltip contentStyle={{ backgroundColor: 'var(--bg-dark)', borderColor: 'var(--border-color)' }} />
                  <Legend iconType="circle" wrapperStyle={{ fontSize: '12px' }} />
                  <Line yAxisId="right" type="monotone" dataKey="plainte" stroke="#8b5cf6" name="Taux plainte" strokeWidth={2} dot={false} />
                  <Line yAxisId="left" type="monotone" dataKey="inbox" stroke="var(--accent-success)" name="Inbox Placement" strokeWidth={2} dot={false} />
                  <Line yAxisId="left" type="monotone" dataKey="score" stroke="var(--accent-primary)" name="Score IP" strokeWidth={2} dot={false} />
                  <Line yAxisId="right" type="monotone" dataKey="defer" stroke="var(--accent-warning)" name="Defer rate" strokeWidth={2} dot={false} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>

        </div>

        {/* RIGHT SIDEBAR */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
          
          <div className="glass-panel" style={{ padding: '16px' }}>
            <div className="flex justify-between items-center mb-4">
              <h3 className="font-bold text-sm">Alertes ({alertData.length})</h3>
              <a href="/alerts" className="text-xs text-primary" style={{ color: 'var(--accent-primary)', textDecoration: 'none' }}>Tout voir</a>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {alertData.map((alert, i) => (
                <div key={i} style={{ borderLeft: `3px solid ${alert.severity === 'CRITICAL' ? 'var(--accent-danger)' : 'var(--accent-warning)'}`, paddingLeft: '8px' }}>
                  <div className="flex justify-between items-center">
                    <span className="text-xs font-bold" style={{ color: alert.severity === 'CRITICAL' ? 'var(--accent-danger)' : 'var(--accent-warning)' }}>{alert.title}</span>
                    <span className="text-xs text-muted" style={{ fontSize: '10px' }}>{alert.time}</span>
                  </div>
                  <div className="text-xs text-muted">{alert.desc}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="glass-panel" style={{ padding: '16px' }}>
            <div className="flex justify-between items-center mb-4">
              <h3 className="font-bold text-sm">Notifications</h3>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <div style={{ display: 'flex', gap: '8px', alignItems: 'flex-start' }}>
                <div style={{ width: '24px', height: '24px', borderRadius: '12px', background: 'rgba(239, 68, 68, 0.2)', color: 'var(--accent-danger)', display: 'flex', alignItems: 'center', justifyItems: 'center', paddingLeft: '4px' }}><Bell size={14} /></div>
                <div>
                  <div className="text-xs font-bold">Alerte Telegram envoyée</div>
                  <div className="text-xs text-muted">Il y a 5 min</div>
                </div>
              </div>
              <div style={{ display: 'flex', gap: '8px', alignItems: 'flex-start' }}>
                <div style={{ width: '24px', height: '24px', borderRadius: '12px', background: 'rgba(59, 130, 246, 0.2)', color: 'var(--accent-primary)', display: 'flex', alignItems: 'center', justifyItems: 'center', paddingLeft: '4px' }}><FileText size={14} /></div>
                <div>
                  <div className="text-xs font-bold">Rapport quotidien prêt</div>
                  <div className="text-xs text-muted">Il y a 1 h</div>
                </div>
              </div>
            </div>
          </div>

          <div className="glass-panel" style={{ padding: '16px' }}>
            <div className="flex justify-between items-center mb-4">
              <h3 className="font-bold text-sm">Audit & Traçabilité</h3>
              <a href="/audit" className="text-xs text-primary" style={{ color: 'var(--accent-primary)', textDecoration: 'none' }}>Tout voir</a>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {auditData.map((audit, i) => (
                <div key={i} style={{ borderBottom: i < auditData.length - 1 ? '1px solid var(--border-color)' : 'none', paddingBottom: i < auditData.length - 1 ? '8px' : '0' }}>
                  <div className="flex justify-between items-center">
                    <span className="text-xs font-bold">{audit.action}</span>
                    <span className="text-xs text-muted" style={{ fontSize: '10px' }}>{audit.date}</span>
                  </div>
                  <div className="text-xs text-muted">Par {audit.user}</div>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
