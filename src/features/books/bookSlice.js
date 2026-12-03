
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';

// Fetch books from Open Library API
export const fetchBooks = createAsyncThunk(
    'books/fetchBooks',
    async (searchTerm) => {
        const response = await axios.get(
            `https://openlibrary.org/search.json?q=${encodeURIComponent(searchTerm)}`
        );

        return response.data.docs;
    }
);

const bookSlice = createSlice({
    name: 'books',

    initialState: {
        books: [],
        readingList: [],
        loading: false,
        error: null
    },

    reducers: {
        addToReadingList: (state, action) => {
            const exists = state.readingList.some(
                (book) => book.key === action.payload.key
            );

            if (!exists) {
                state.readingList.push(action.payload);
            }
        },

        removeFromReadingList: (state, action) => {
            state.readingList = state.readingList.filter(
                (book) => book.key !== action.payload
            );
        },

        clearReadingList: (state) => {
            state.readingList = [];
        }
    },

    extraReducers: (builder) => {
        builder
            .addCase(fetchBooks.pending, (state) => {
                state.loading = true;
                state.error = null;
            })

            .addCase(fetchBooks.fulfilled, (state, action) => {
                state.loading = false;
                state.books = action.payload;
            })

            .addCase(fetchBooks.rejected, (state) => {
                state.loading = false;
                state.error = 'Failed to fetch books';
            });
    }
});

export const {
    addToReadingList,
    removeFromReadingList,
    clearReadingList
} = bookSlice.actions;

export default bookSlice.reducer;
