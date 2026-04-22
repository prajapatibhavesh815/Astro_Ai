import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import api from '../../utils/api';

export const fetchMyKundli = createAsyncThunk('kundli/fetchMy', async (_, { rejectWithValue }) => {
  try {
    const { data } = await api.get('/kundli/my');
    return data;
  } catch (err) {
    return rejectWithValue(err.response?.data?.error);
  }
});

export const generateKundli = createAsyncThunk('kundli/generate', async (params, { rejectWithValue }) => {
  try {
    const { data } = await api.post('/kundli/generate', params);
    return data;
  } catch (err) {
    return rejectWithValue(err.response?.data?.error);
  }
});

const kundliSlice = createSlice({
  name: 'kundli',
  initialState: { data: null, loading: false, error: null },
  reducers: { clearKundli(state) { state.data = null; } },
  extraReducers: (builder) => {
    builder
      .addCase(fetchMyKundli.pending, (s) => { s.loading = true; })
      .addCase(fetchMyKundli.fulfilled, (s, a) => { s.loading = false; s.data = a.payload; })
      .addCase(fetchMyKundli.rejected, (s, a) => { s.loading = false; s.error = a.payload; })
      .addCase(generateKundli.pending, (s) => { s.loading = true; })
      .addCase(generateKundli.fulfilled, (s, a) => { s.loading = false; s.data = a.payload; })
      .addCase(generateKundli.rejected, (s, a) => { s.loading = false; s.error = a.payload; });
  }
});

export const { clearKundli } = kundliSlice.actions;
export default kundliSlice.reducer;
