import { useState } from 'react';
import { Link } from 'react-router-dom';

export default function CustomerMyHomePage() {
  const [rooms, setRooms] = useState(() => JSON.parse(localStorage.getItem('serbiny-rooms')) || [
    { name: 'Salon', detail: '35 m² · climatisation, peinture' },
    { name: 'Cuisine', detail: '18 m² · plomberie, entretien' },
  ]);
  const [name, setName] = useState('');
  function addRoom(event) {
    event.preventDefault();
    if (!name.trim()) return;
    const next = [...rooms, { name: name.trim(), detail: 'Nouvelle pièce · à compléter' }];
    setRooms(next);
    localStorage.setItem('serbiny-rooms', JSON.stringify(next));
    setName('');
  }
  return (
    <div className="role-page">
      <div className="role-page-heading"><div><span>Mon quotidien</span><h1>Ma maison</h1></div><Link className="button" to="/services">Ajouter une prestation</Link></div>
      <div className="home-profile"><img src="/images/hero-home.jpg" alt="Maison de démonstration" /><div><span>Résidence principale</span><h2>Les Jardins, Tunis</h2><p>Appartement · 2 chambres · 86 m²</p></div></div>
      <section className="role-section">
        <div className="role-section-heading"><div><span>Pièces et équipements</span><h2>Votre intérieur</h2></div></div>
        <div className="room-grid">{rooms.map((room, index) => <article key={index}><span>{String(index + 1).padStart(2, '0')}</span><h3>{room.name}</h3><p>{room.detail}</p></article>)}</div>
        <form className="inline-form" onSubmit={addRoom}><input value={name} onChange={(event) => setName(event.target.value)} placeholder="Nom d'une nouvelle pièce" /><button className="button" type="submit">Ajouter</button></form>
      </section>
    </div>
  );
}
