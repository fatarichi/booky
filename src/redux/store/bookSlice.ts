import { createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';
import type { Book } from '../../types/books';

interface BooksState {
  favorites: Book[];
}

const initialState: BooksState = {
  favorites: [],
};

const booksSlice = createSlice({
  name: 'books',
  initialState,
  reducers: {
    toggleFavorite(state, action: PayloadAction<Book>) {
      const exists = state.favorites.find((b) => b.id === action.payload.id);

      if (exists) {
        state.favorites = state.favorites.filter(
          (b) => b.id !== action.payload.id
        );
      } else {
        state.favorites.push(action.payload);
      }
    },
  },
});

export const { toggleFavorite } = booksSlice.actions;
export default booksSlice.reducer;
