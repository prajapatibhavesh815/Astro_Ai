import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import api from '../../utils/api';

export const fetchHoroscope = createAsyncThunk(
  'horoscope/fetch',
  async ({ sign, period = 'daily', lang = 'en' }, { rejectWithValue }) => {
    try {
      const { data } = await api.get(`/horoscope/${sign}/${period}?lang=${lang}`);
      // Backend returned an error object (503 etc.)
      if (data?.error) {
        return rejectWithValue({ sign, period, lang, message: data.message });
      }
      return { sign, period, lang, data };
    } catch (err) {
      const msg = err.response?.data?.message || err.response?.data?.error || 'Horoscope unavailable';
      return rejectWithValue({ sign, period, lang, message: msg });
    }
  }
);

const horoscopeSlice = createSlice({
  name: 'horoscope',
  initialState: {
    cache: {},          // keyed by "sign:period:lang" → data
    errors: {},         // keyed by "sign:period:lang" → error message
    sign: null,
    period: 'daily',
    lang: 'en',
    loading: false,
    error: null,
  },
  reducers: {
    setSign(state, action)   { state.sign   = action.payload; },
    setPeriod(state, action) { state.period = action.payload; },
    setLang(state, action)   { state.lang   = action.payload; },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchHoroscope.pending, (s) => { s.loading = true; s.error = null; })
      .addCase(fetchHoroscope.fulfilled, (s, a) => {
        s.loading = false;
        const { sign, period, lang, data } = a.payload;
        const key = `${sign}:${period}:${lang}`;
        s.cache[key]  = data;
        delete s.errors[key];   // clear any previous error for this key
        s.sign   = sign;
        s.period = period;
        s.lang   = lang;
      })
      .addCase(fetchHoroscope.rejected, (s, a) => {
        s.loading = false;
        const p = a.payload || {};
        const key = `${p.sign || ''}:${p.period || 'daily'}:${p.lang || 'en'}`;
        s.errors[key] = p.message || 'Horoscope unavailable';
        s.error = p.message || 'Horoscope unavailable';
        // Update sign/period/lang so the UI knows which key to look up
        if (p.sign)   s.sign   = p.sign;
        if (p.period) s.period = p.period;
        if (p.lang)   s.lang   = p.lang;
      });
  },
});

export const { setSign, setPeriod, setLang } = horoscopeSlice.actions;

/** Returns cached horoscope data for the current sign/period/lang */
export const selectHoroscope = (state) => {
  const { sign, period, lang, cache } = state.horoscope;
  const effectiveSign = sign || state.auth?.user?.sunSign;
  if (!effectiveSign) return null;
  return cache[`${effectiveSign}:${period}:${lang}`] || null;
};

/** Returns error message for the current sign/period/lang (null if no error) */
export const selectHoroscopeError = (state) => {
  const { sign, period, lang, errors } = state.horoscope;
  const effectiveSign = sign || state.auth?.user?.sunSign;
  if (!effectiveSign) return null;
  return errors[`${effectiveSign}:${period}:${lang}`] || null;
};

export const selectHoroscopeLoading = (state) => state.horoscope.loading;

export default horoscopeSlice.reducer;
