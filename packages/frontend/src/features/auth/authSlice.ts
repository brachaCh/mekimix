import { createSlice, PayloadAction } from "@reduxjs/toolkit"
import {UserToken } from '../../../../shared/src/types/User'

interface AuthState {
  user: UserToken | null
  isLoggedIn: boolean
}

const initialState: AuthState = {
  user: null,
  isLoggedIn: false,
}

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    setUser: (state, action: PayloadAction<UserToken>) => {
      state.user = action.payload
      state.isLoggedIn = true
    },
  },
})

export const { setUser } = authSlice.actions

export const selectCurrentUser = (state: { auth: AuthState }) => state.auth.user

export const selectIsLoggedIn = (state: { auth: AuthState }) => state.auth.isLoggedIn

export default authSlice.reducer
