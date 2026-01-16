import { useEffect, useState } from 'react'
import { useDispatch } from 'react-redux'
import { addUser, updateUser } from '../redux/actions.js'

const cities = ['Agadir', 'Rabat', 'Casablanca']

const emptyForm = {
  id: null,
  nom: '',
  prenom: '',
  ville: cities[0],
}

function UserForm({ editUser, onClearEdit }) {
  const dispatch = useDispatch()
  const [formData, setFormData] = useState(emptyForm)

  useEffect(() => {
    if (editUser) {
      setFormData(editUser)
    } else {
      setFormData(emptyForm)
    }
  }, [editUser])

  const handleChange = (event) => {
    const { name, value } = event.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    if (!formData.nom.trim() || !formData.prenom.trim()) {
      return
    }

    if (editUser) {
      dispatch(updateUser(formData))
    } else {
      dispatch(addUser({ ...formData, id: Date.now() }))
    }

    setFormData(emptyForm)
    onClearEdit()
  }

  const handleClear = () => {
    setFormData(emptyForm)
    onClearEdit()
  }

  return (
    <form className="form" onSubmit={handleSubmit}>
      <label className="field">
        Nom
        <input
          type="text"
          name="nom"
          value={formData.nom}
          onChange={handleChange}
          placeholder="Nom"
        />
      </label>

      <label className="field">
        Prenom
        <input
          type="text"
          name="prenom"
          value={formData.prenom}
          onChange={handleChange}
          placeholder="Prenom"
        />
      </label>

      <label className="field">
        Ville
        <select name="ville" value={formData.ville} onChange={handleChange}>
          {cities.map((city) => (
            <option key={city} value={city}>
              {city}
            </option>
          ))}
        </select>
      </label>

      <div className="actions">
        <button type="submit" className="primary">
          {editUser ? 'Mettre a jour' : 'Enregistrer'}
        </button>
        <button type="button" className="ghost" onClick={handleClear}>
          Clear
        </button>
      </div>
    </form>
  )
}

export default UserForm
