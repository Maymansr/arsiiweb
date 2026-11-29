import { useState } from 'react';
import { useApp } from '../../context/AppContext';

const copy = {
  customers: { eyebrow: 'Base clients', title: 'Gestion des clients', columns: ['Nom', 'Ville', 'Demandes', 'Statut'], rows: [['Meriem K.', 'Tunis', '3', 'Actif'], ['Sofien A.', 'La Marsa', '2', 'Actif'], ['Leila B.', 'Sousse', '5', 'VIP']] },
  professionals: { eyebrow: 'Réseau local', title: 'Gestion des professionnels', columns: ['Nom', 'Métier', 'Interventions', 'Statut'], rows: [['Karim Ben Salem', 'Plomberie', '86', 'Disponible'], ['Amira Trabelsi', 'Nettoyage', '64', 'Disponible'], ['Youssef Gharsalli', 'Électricité', '52', 'Occupé']] },
  bookings: { eyebrow: 'Opérations', title: 'Gestion des réservations', columns: ['Référence', 'Service', 'Client', 'Statut'], rows: [['RDV-104', 'Climatisation', 'K. Mansour', 'Confirmé'], ['RDV-105', 'Nettoyage', 'L. Ben Ali', 'Terminée'], ['RDV-106', 'Plomberie', 'M. Kacem', 'À confirmer']] },
  payments: { eyebrow: 'Comptabilité', title: 'Paiements et commissions', columns: ['Transaction', 'Professionnel', 'Montant', 'Commission'], rows: [['PAY-881', 'Karim Ben Salem', '320 TND', '32 TND'], ['PAY-882', 'Amira Trabelsi', '180 TND', '18 TND'], ['PAY-883', 'Nour Bouzid', '450 TND', '45 TND']] },
  support: { eyebrow: 'Centre d’aide', title: 'Demandes de support', columns: ['Ticket', 'Sujet', 'Client', 'Statut'], rows: [['SUP-32', 'Report de rendez-vous', 'Meriem K.', 'Ouvert'], ['SUP-33', 'Facturation', 'Sofien A.', 'En cours'], ['SUP-34', 'Profil professionnel', 'Amira T.', 'Résolu']] },
};

export default function AdminManagementPage({ section = 'customers' }) {
  const content = copy[section];
  const [statuses, setStatuses] = useState(() => Object.fromEntries(content.rows.map((row) => [row[0], row[row.length - 1]])));
  const { professionals } = useApp();
  function advance(row) {
    const current = statuses[row[0]];
    const options = ['Actif', 'Disponible', 'Occupé', 'Confirmé', 'Terminée', 'À confirmer', 'Ouvert', 'En cours', 'Résolu'];
    const next = options[(options.indexOf(current) + 1) % options.length];
    setStatuses((previous) => ({ ...previous, [row[0]]: next }));
  }
  return (
    <div className="role-page">
      <div className="role-page-heading"><div><span>{content.eyebrow}</span><h1>{content.title}</h1></div><button type="button" className="button">Exporter</button></div>
      <div className="admin-table"><table><thead><tr>{content.columns.map((column) => <th key={column}>{column}</th>)}</tr></thead><tbody>{content.rows.map((row) => <tr key={row[0]}>{row.map((cell, index) => <td key={index}>{index === row.length - 1 ? <button type="button" className="status-pill status-button" onClick={() => advance(row)}>{statuses[row[0]]}</button> : cell}</td>)}</tr>)}</tbody></table></div>
      {section === 'professionals' && <p className="admin-note">{professionals.length} professionnels disponibles dans l’application locale.</p>}
    </div>
  );
}
