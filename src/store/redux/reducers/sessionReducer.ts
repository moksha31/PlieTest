import { createSlice, PayloadAction } from '@reduxjs/toolkit';


interface SessionState {
  user: any | null;
  token: string | null;
  isAuthenticated: boolean;
}

// Heuristic to extract token from various possible raw response structures
const extractToken = (data: any): string | null => {
  if (!data) return null;
  return data.data?.token || data.token || data.access_token || null;
};

const initialState: SessionState = {
  user: null,
  token: null,
  isAuthenticated: false,
};

export const sessionSlice = createSlice({
  name: 'session',
  initialState,
  reducers: {
    setSession: (state, action: PayloadAction<any>) => {
      state.user = action.payload;
      state.token = extractToken(action.payload);
      state.isAuthenticated = !!state.token;
    },
    clearSession: (state) => {
      state.user = null;
      state.token = null;
      state.isAuthenticated = false;
    },
  },
});


export const { setSession, clearSession } = sessionSlice.actions;
export default sessionSlice.reducer;
