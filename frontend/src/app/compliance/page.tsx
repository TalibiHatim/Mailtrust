'use client';

import React from 'react';

export default function CompliancePage() {
  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Conformité (Loi 09-08 & RGPD)</h1>
      <p className="text-muted mb-4">Statut légal et souveraineté des données.</p>

      <div className="dashboard-grid" style={{ padding: 0 }}>
        <div className="glass-panel" style={{ borderLeft: '4px solid var(--accent-success)' }}>
          <h3 className="text-lg font-bold mb-2">Conformité RGPD</h3>
          <p className="text-muted mb-4">Toutes les données de tracking et PII (Personally Identifiable Information) sont anonymisées dans les logs PMTA et ARF.</p>
          <span className="text-success font-bold">✓ Conforme</span>
        </div>

        <div className="glass-panel" style={{ borderLeft: '4px solid var(--accent-success)' }}>
          <h3 className="text-lg font-bold mb-2">Loi 09-08 (Maroc)</h3>
          <p className="text-muted mb-4">Hébergement local ou dans des zones autorisées par la CNDP. Conservation des données d'identification sécurisée.</p>
          <span className="text-success font-bold">✓ Conforme</span>
        </div>

        <div className="glass-panel" style={{ borderLeft: '4px solid var(--accent-primary)' }}>
          <h3 className="text-lg font-bold mb-2">Souveraineté des Données</h3>
          <p className="text-muted mb-4">Toutes les données Time-Series (TimescaleDB) et Redis sont hébergées au sein de l'Union Européenne (ou localement).</p>
          <span className="text-primary font-bold">Info: Serveurs FR/EU</span>
        </div>
      </div>
    </div>
  );
}
