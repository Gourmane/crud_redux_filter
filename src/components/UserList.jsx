import { useDispatch, useSelector } from 'react-redux'
import { deleteUser } from '../redux/actions.js'

function UserList({ onEdit }) {
  const dispatch = useDispatch()
  const users = useSelector((state) => state.usersState.users)
  const filterCity = useSelector((state) => state.usersState.filterCity)

  const visibleUsers = filterCity
    ? users.filter((user) => user.ville === filterCity)
    : users

  return (
    <div className="table-wrapper">
      <table className="table">
        <thead>
          <tr>
            <th>Id</th>
            <th>Nom</th>
            <th>Prenom</th>
            <th>Ville</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {visibleUsers.length === 0 ? (
            <tr>
              <td colSpan="5" className="empty">
                Aucun utilisateur a afficher
              </td>
            </tr>
          ) : (
            visibleUsers.map((user) => (
              <tr key={user.id}>
                <td>{user.id}</td>
                <td>{user.nom}</td>
                <td>{user.prenom}</td>
                <td>{user.ville}</td>
                <td className="row-actions">
                  <button
                    type="button"
                    className="link"
                    onClick={() => onEdit(user)}
                  >
                    Modifier
                  </button>
                  <button
                    type="button"
                    className="link danger"
                    onClick={() => dispatch(deleteUser(user.id))}
                  >
                    Supprimer
                  </button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  )
}

export default UserList
