import './globals.css';
import type { Metadata } from 'next';

import { Home, BarChart2, AlertTriangle, Inbox, FileText, Shield, Target, Bell, History, Activity, CheckCircle, Settings, Users, Globe } from 'lucide-react';

export const metadata: Metadata = {
  title: 'MailTrust - Deliverability Control Tower',
  description: 'Email Deliverability Monitoring Platform',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <div style={{ display: 'flex', minHeight: '100vh' }}>
          {/* Sidebar placeholder */}
          <aside className="glass-panel" style={{ width: '250px', borderRadius: '0', borderRight: '1px solid var(--border-color)', borderTop: 'none', borderBottom: 'none', borderLeft: 'none', flexShrink: 0 }}>
            <h2 className="text-lg font-bold mb-6" style={{ color: 'var(--accent-primary)', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Shield size={24} /> MailTrust
            </h2>
            <nav style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <a href="/" style={{ color: 'var(--text-main)', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '12px' }}><Home size={18} /> Vue d'ensemble</a>
              <a href="/snds" className="text-muted" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '12px' }}><BarChart2 size={18} /> Ingestion SNDS</a>
              <a href="/complaints" className="text-muted" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '12px' }}><AlertTriangle size={18} /> Plaintes FBL (ARF)</a>
              <a href="/inbox-placement" className="text-muted" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '12px' }}><Inbox size={18} /> Inbox Placement</a>
              <a href="/pmta-logs" className="text-muted" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '12px' }}><FileText size={18} /> Journaux PMTA</a>
              <a href="/domain-health" className="text-muted" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '12px' }}><Shield size={18} /> Scores & Réputation</a>
              <a href="/quota" className="text-muted" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '12px' }}><Target size={18} /> Quota d'envoi</a>
              <a href="/alerts" className="text-muted" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '12px' }}><Bell size={18} /> Alertes & Notifications</a>
              <a href="/history" className="text-muted" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '12px' }}><History size={18} /> Historique</a>
              <a href="/audit" className="text-muted" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '12px' }}><Activity size={18} /> Audit & Traçabilité</a>
              <a href="/compliance" className="text-muted" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '12px' }}><CheckCircle size={18} /> Conformité</a>
              <a href="/settings" className="text-muted" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '12px' }}><Settings size={18} /> Paramètres</a>
              <a href="/users" className="text-muted" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '12px' }}><Users size={18} /> Utilisateurs & Rôles</a>
              <a href="/dns" className="text-muted" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '12px' }}><Globe size={18} /> Monitoring DNS</a>
            </nav>
          </aside>
          
          {/* Main Content */}
          <main style={{ flex: 1, padding: '24px' }}>
            {children}
          </main>
        </div>
      </body>
    </html>
  );
}
