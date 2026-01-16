export const ADD_USER = 'ADD_USER'
export const UPDATE_USER = 'UPDATE_USER'
export const DELETE_USER = 'DELETE_USER'
export const FILTER_BY_CITY = 'FILTER_BY_CITY'

export const addUser = (user) => ({
  type: ADD_USER,
  payload: user,
})

export const updateUser = (user) => ({
  type: UPDATE_USER,
  payload: user,
})

export const deleteUser = (userId) => ({
  type: DELETE_USER,
  payload: userId,
})

export const filterByCity = (city) => ({
  type: FILTER_BY_CITY,
  payload: city,
})
