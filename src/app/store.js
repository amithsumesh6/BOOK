
import { configureStore } from '@reduxjs/toolkit';
import bookReducer from '../features/books/bookSlice';

const savedReadingList = JSON.parse(
    localStorage.getItem('readingList') || '[]'
);

export const store = configureStore({
    reducer: {
        books: bookReducer
    },

    preloadedState: {
        books: {
            books: [],
            readingList: savedReadingList,
            loading: false,
            error: null
        }
    }
});

store.subscribe(() => {
    const readingList = store.getState().books.readingList;

    localStorage.setItem(
        'readingList',
        JSON.stringify(readingList)
    );
});
