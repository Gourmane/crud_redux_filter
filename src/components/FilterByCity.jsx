import { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { filterByCity } from '../redux/actions.js'

const cities = ['Agadir', 'Rabat', 'Casablanca']

function FilterByCity() {
  const dispatch = useDispatch()
  const activeFilter = useSelector((state) => state.usersState.filterCity)
  const [selectedCity, setSelectedCity] = useState('')

  useEffect(() => {
    setSelectedCity(activeFilter)
  }, [activeFilter])

  const handleFilter = () => {
    dispatch(filterByCity(selectedCity))
  }

  const handleClear = () => {
    setSelectedCity('')
    dispatch(filterByCity(''))
  }

  return (
    <div className="filter">
      <label className="field">
        Filtrer par ville
        <select
          value={selectedCity}
          onChange={(event) => setSelectedCity(event.target.value)}
        >
          <option value="">Toutes les villes</option>
          {cities.map((city) => (
            <option key={city} value={city}>
              {city}
            </option>
          ))}
        </select>
      </label>
      <div className="actions">
        <button type="button" className="primary" onClick={handleFilter}>
          Filtrer
        </button>
        <button type="button" className="ghost" onClick={handleClear}>
          Clear
        </button>
      </div>
    </div>
  )
}

export default FilterByCity
