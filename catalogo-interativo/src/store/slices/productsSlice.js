import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import api from '../../services/api';

const male = ['mens-shirts', 'mens-shoes', 'mens-watches'];
const female = ['womens-bags', 'womens-dresses', 'womens-jewellery', 'womens-shoes', 'womens-watches'];

export const fetchProductsByTab = createAsyncThunk('products/fetchByTab', async (tab) => {
  const categories = tab === 'masculino' ? male : female;
  const responses = await Promise.all(categories.map(c => api.get(`/products/category/${c}`)));
  const items = responses.flatMap(r => r.data.products);
  return { tab, items };
});

const slice = createSlice({
  name: 'products',
  initialState: {
    tab: 'masculino',
    itemsByTab: { masculino: [], feminino: [] },
    loading: false,
    error: null,
  },
  reducers: {
    setTab: (state, action) => { state.tab = action.payload; },
  },
  extraReducers: (b) => {
    b.addCase(fetchProductsByTab.pending, (s) => { s.loading = true; s.error = null; })
     .addCase(fetchProductsByTab.fulfilled, (s, a) => { s.loading = false; s.itemsByTab[a.payload.tab] = a.payload.items; })
     .addCase(fetchProductsByTab.rejected, (s, a) => { s.loading = false; s.error = a.error?.message || 'Erro ao buscar produtos'; });
  }
});

export const { setTab } = slice.actions;
export default slice.reducer;
