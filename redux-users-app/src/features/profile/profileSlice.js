import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

export const loadUserById = createAsyncThunk(
  'profile/loadUserById',
  async (id, { rejectWithValue }) => {
    try {
      const res = await fetch(
        `https://jsonplaceholder.typicode.com/users/${id}`
      );

      const data = await res.json();

      
      if (!data || !data.id) {
        return rejectWithValue(`Error not found user id: ${id}`);
      }

      return data;
    } catch (err) {
      return rejectWithValue('Error: network request failed');
    }
  }
);

const profileSlice = createSlice({
  name: 'profile',
  initialState: {
    user: null,
    loading: false,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(loadUserById.pending, (state) => {
        state.loading = true;
        state.error = null;
        state.user = null;
      })
      .addCase(loadUserById.fulfilled, (state, action) => {
        state.loading = false;
        state.user = action.payload;
      })
      .addCase(loadUserById.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || 'Something went wrong';
      });
  },
});

export default profileSlice.reducer;