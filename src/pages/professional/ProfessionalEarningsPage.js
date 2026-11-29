import { useState } from 'react';

export default function ProfessionalEarningsPage() {
  const [period, setPeriod] = useState('Novembre');
  const history = [
    ['26 Nov.', 'Nettoyage · Amira', 180],
    ['24 Nov.', 'Plomberie · Karim', 320],
    ['21 Nov.', 'Dépannage · Youssef', 240],
  ];
  return (
    <div className="role-page">
      <div className="role-page-heading"><div><span>Historique</span><h1>Mes revenus</h1></div><select className="role-select" value={period} onChange={(event) => setPeriod(event.target.value)}><option>Novembre</option><option>Octobre</option><option>Septembre</option></select></div>
      <div className="earnings-summary"><article><span>Revenus bruts</span><strong>{period === 'Novembre' ? '860' : period === 'Octobre' ? '1 240' : '1 080'} TND</strong></article><article><span>Commission Serbiny</span><strong>{period === 'Novembre' ? '-86 TND' : '-124 TND'}</strong></article><article><span>Revenu net</span><strong>{period === 'Novembre' ? '774 TND' : '1 116 TND'}</strong></article></div>
      <section className="role-section"><div className="role-section-heading"><div><span>Période sélectionnée</span><h2>Historique des paiements</h2></div></div>{history.map(([date, title, amount]) => <div className="earning-row" key={date}><time>{date}</time><b>{title}</b><strong>{amount} TND</strong></div>)}</section>
    </div>
  );
}
