'use client';

import React from 'react';

export default function SettingsPage() {
  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Paramètres du système</h1>

      <div className="glass-panel mb-4">
        <h3 className="text-lg font-bold mb-4">Configurations API</h3>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div>
            <label className="text-muted text-sm block mb-1">Clé API Microsoft SNDS</label>
            <input type="password" value="************************" readOnly style={{ width: '100%', padding: '10px', borderRadius: '4px', border: '1px solid var(--border-color)', background: 'var(--bg-dark)', color: 'white' }} />
          </div>
          <div>
            <label className="text-muted text-sm block mb-1">URL Webhook PowerMTA</label>
            <input type="text" value="https://api.mailtrust.com/webhooks/pmta" readOnly style={{ width: '100%', padding: '10px', borderRadius: '4px', border: '1px solid var(--border-color)', background: 'var(--bg-dark)', color: 'white' }} />
          </div>
          <button style={{ background: 'var(--panel-bg)', border: '1px solid var(--border-color)', color: 'white', padding: '10px 20px', borderRadius: '6px', cursor: 'pointer', width: 'fit-content' }}>
            Modifier les clés
          </button>
        </div>
      </div>
    </div>
  );
}
