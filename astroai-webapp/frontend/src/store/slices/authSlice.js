import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import api from '../../utils/api';

export const loginUser = createAsyncThunk('auth/login', async (credentials, { rejectWithValue, dispatch }) => {
  try {
    const { data } = await api.post('/auth/login', credentials);
    localStorage.setItem('astroai_token', data.token);
    // Eagerly fetch horoscope right after login — don't wait for App.jsx useEffect
    if (data.user?.sunSign) {
      const { fetchHoroscope } = await import('./horoscopeSlice');
      const lang = data.user.language === 'hi' ? 'hi' : data.user.language === 'gu' ? 'gu' : 'en';
      dispatch(fetchHoroscope({ sign: data.user.sunSign, period: 'daily', lang }));
    }
    return data;
  } catch (err) {
    return rejectWithValue(err.response?.data?.error || 'Login failed');
  }
});

export const registerUser = createAsyncThunk('auth/register', async (userData, { rejectWithValue, dispatch }) => {
  try {
    const { data } = await api.post('/auth/register', userData);
    localStorage.setItem('astroai_token', data.token);
    // Eagerly fetch horoscope right after register
    if (data.user?.sunSign) {
      const { fetchHoroscope } = await import('./horoscopeSlice');
      const lang = data.user.language === 'hi' ? 'hi' : data.user.language === 'gu' ? 'gu' : 'en';
      dispatch(fetchHoroscope({ sign: data.user.sunSign, period: 'daily', lang }));
    }
    return data;
  } catch (err) {
    const errorData = err.response?.data || {};
    return rejectWithValue({
      error: errorData.error || 'Registration failed',
      message: errorData.message || err.response?.data?.error || 'Registration failed',
      field: errorData.field || null
    });
  }
});

export const fetchMe = createAsyncThunk('auth/me', async (_, { rejectWithValue, dispatch }) => {
  try {
    const { data } = await api.get('/auth/me');
    // Also fetch horoscope on page refresh if not already cached
    if (data.user?.sunSign) {
      const { fetchHoroscope } = await import('./horoscopeSlice');
      const lang = data.user.language === 'hi' ? 'hi' : data.user.language === 'gu' ? 'gu' : 'en';
      dispatch(fetchHoroscope({ sign: data.user.sunSign, period: 'daily', lang }));
    }
    return data;
  } catch (err) {
    return rejectWithValue(err.response?.data?.error);
  }
});

const authSlice = createSlice({
  name: 'auth',
  initialState: {
    user: null,
    token: localStorage.getItem('astroai_token'),
    loading: false,
    error: null
  },
  reducers: {
    logout(state) {
      state.user = null;
      state.token = null;
      localStorage.removeItem('astroai_token');
    },
    clearError(state) { state.error = null; }
  },
  extraReducers: (builder) => {
    builder
      .addCase(loginUser.pending, (s) => { s.loading = true; s.error = null; })
      .addCase(loginUser.fulfilled, (s, a) => { s.loading = false; s.token = a.payload.token; s.user = a.payload.user; })
      .addCase(loginUser.rejected, (s, a) => { s.loading = false; s.error = a.payload; })
      .addCase(registerUser.pending, (s) => { s.loading = true; s.error = null; })
      .addCase(registerUser.fulfilled, (s, a) => { s.loading = false; s.token = a.payload.token; s.user = a.payload.user; })
      .addCase(registerUser.rejected, (s, a) => { 
        s.loading = false; 
        s.error = typeof a.payload === 'string' ? a.payload : a.payload?.message || 'Registration failed';
      })
      .addCase(fetchMe.fulfilled, (s, a) => { s.user = a.payload.user; });
  }
});

export const { logout, clearError } = authSlice.actions;
export default authSlice.reducer;
