import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import type { Invoice } from '../../types';
import apiClient from '../../api/axios';

interface InvoicesState {
  invoices: Invoice[];
  status: 'idle' | 'loading' | 'succeeded' | 'failed';
  error: string | null;
}

const initialState: InvoicesState = {
  invoices: [],
  status: 'idle',
  error: null,
};


export const fetchInvoices = createAsyncThunk('invoices/fetchInvoices', async () => {
  const response = await apiClient.get<Invoice[]>('/invoices');
  return response.data;
});

const invoicesSlice = createSlice({
  name: 'invoices',
  initialState,
  reducers: {
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchInvoices.pending, (state) => {
        state.status = 'loading';
      })
      .addCase(fetchInvoices.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.invoices = action.payload;
      })
      .addCase(fetchInvoices.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.error.message || 'Something went wrong';
      });
  },
});

export default invoicesSlice.reducer;