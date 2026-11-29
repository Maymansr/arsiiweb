import { useState } from 'react';
import { professionals } from '../../data';
import { useApp } from '../../context/AppContext';

export default function AdminRequestsPage() {
  const { requests, assignRequest } = useApp();
  const [selections, setSelections] = useState({});
  return (
    <div className="role-page">
      <div className="role-page-heading"><div><span>Dispatch</span><h1>Demandes de service</h1></div></div>
      <div className="dispatch-list">{requests.map((item) => (
        <article key={item.id}>
          <div className="dispatch-main"><span>{item.id}</span><h2>{item.service}</h2><p>{item.customer} · {item.city}</p><p>{item.date} à {item.time}</p></div>
          <div className="dispatch-match"><label>Professionnel<select value={selections[item.id] || item.assignedTo || ''} onChange={(event) => setSelections({ ...selections, [item.id]: event.target.value })}><option value="">Choisir un professionnel</option>{professionals.map((person) => <option key={person.id}>{person.name}</option>)}</select></label><button type="button" className="button" disabled={!(selections[item.id] || item.assignedTo)} onClick={() => assignRequest(item.id, selections[item.id] || item.assignedTo)}>Assigner</button></div>
          <span className="status-pill">{item.status}</span>
        </article>
      ))}</div>
    </div>
  );
}
