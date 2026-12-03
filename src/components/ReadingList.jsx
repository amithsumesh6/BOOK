
import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';

import {
    removeFromReadingList,
    clearReadingList
} from '../features/books/bookSlice';

function ReadingList() {

    const dispatch = useDispatch();

    const readingList = useSelector(
        (state) => state.books.readingList
    );

    const [searchTerm, setSearchTerm] = useState('');

    const filteredBooks = readingList.filter((book) =>
        (book.title || '').toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="reading-container">

            <h1>My Reading List 📖</h1>

            <p>Manage your favourite books here.</p>

            <div className="reading-search">

                <input
                    type="text"
                    placeholder="Search saved books by title..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                />

                <button
                    className="clear-btn"
                    onClick={() => dispatch(clearReadingList())}
                    disabled={readingList.length === 0}
                >
                    Clear All
                </button>

            </div>

            <div className="book-container">

                {filteredBooks.length === 0 ? (

                    <h3>
                        {readingList.length === 0
                            ? 'Your reading list is empty!'
                            : 'No books found!'}
                    </h3>

                ) : (

                    filteredBooks.map((book) => (

                        <div className="book-card" key={book.key}>

                            <img
                                src={
                                    book.cover_i
                                        ? `https://covers.openlibrary.org/b/id/${book.cover_i}-M.jpg`
                                        : 'https://placehold.co/150x200?text=No+Cover'
                                }
                                alt={book.title || 'Book cover'}
                            />

                            <h3>{book.title || 'Unknown Title'}</h3>

                            <p>
                                Author: {book.author_name?.[0] || 'Unknown'}
                            </p>

                            <button
                                className="remove-btn"
                                onClick={() =>
                                    dispatch(removeFromReadingList(book.key))
                                }
                            >
                                Remove
                            </button>

                        </div>

                    ))

                )}

            </div>

        </div>
    );
}

export default ReadingList;
