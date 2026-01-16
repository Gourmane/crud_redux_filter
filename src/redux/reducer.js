import { combineReducers } from 'redux'
import {
  ADD_USER,
  UPDATE_USER,
  DELETE_USER,
  FILTER_BY_CITY,
} from './actions.js'

const initialState = {
  users: [],
  filterCity: '',
}

const usersReducer = (state = initialState, action) => {
  switch (action.type) {
    case ADD_USER:
      return { ...state, users: [...state.users, action.payload] }
    case UPDATE_USER:
      return {
        ...state,
        users: state.users.map((user) =>
          user.id === action.payload.id ? action.payload : user,
        ),
      }
    case DELETE_USER:
      return {
        ...state,
        users: state.users.filter((user) => user.id !== action.payload),
      }
    case FILTER_BY_CITY:
      return { ...state, filterCity: action.payload }
    default:
      return state
  }
}

const rootReducer = combineReducers({
  usersState: usersReducer,
})

export default rootReducer
