import './App.css'
import UserForm from './components/UserForm.jsx'
import UserList from './components/UserList.jsx'
import FilterByCity from './components/FilterByCity.jsx'
import { useState } from 'react'

function App() {
  const [editUser, setEditUser] = useState(null)

  return (
    <div className="app">
      <header className="header">
        <h1>CRUD Utilisateurs - React + Redux (Classic)</h1>
        <p className="subtitle">TP simple: ajouter, modifier, supprimer et filtrer</p>
      </header>

      <section className="card">
        <h2>Formulaire utilisateur</h2>
        <UserForm editUser={editUser} onClearEdit={() => setEditUser(null)} />
      </section>

      <section className="card">
        <h2>Filtrer par ville</h2>
        <FilterByCity />
      </section>

      <section className="card">
        <h2>Liste des utilisateurs</h2>
        <UserList onEdit={setEditUser} />
      </section>
    </div>
  )
}

export default App
