import { useState } from 'react';

export default function ProfessionalProfilePage() {
  const [saved, setSaved] = useState(false);
  function submit(event) { event.preventDefault(); setSaved(true); }
  return (
    <div className="role-page">
      <div className="role-page-heading"><div><span>Identité publique</span><h1>Mon profil professionnel</h1></div></div>
      <form className="profile-edit-form" onSubmit={submit}>
        <div className="profile-edit-header"><img src="/images/profile-karim.jpg" alt="Karim Ben Salem" /><button type="button" className="small-button">Changer la photo</button></div>
        <label>Nom complet<input defaultValue="Karim Ben Salem" /></label><label>Métier<input defaultValue="Plombier · Dépannage" /></label><label>Ville<input defaultValue="Tunis" /></label><label>Présentation<textarea rows="5" defaultValue="Artisan plombier depuis plus de 12 ans, je propose des réparations rapides et des installations durables." /></label>
        <button className="button" type="submit">Enregistrer</button>{saved && <p className="form-feedback" role="status">Profil mis à jour dans cette démonstration.</p>}
      </form>
    </div>
  );
}
