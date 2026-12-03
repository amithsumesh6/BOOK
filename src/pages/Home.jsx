
import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';

import { fetchBooks, addToReadingList } from '../features/books/bookSlice';

function Home() {

    const dispatch = useDispatch();

    const { books, loading, error, readingList } = useSelector(
        (state) => state.books
    );

    const [searchTerm, setSearchTerm] = useState('');

    const handleSearch = () => {
        if (searchTerm.trim()) {
            dispatch(fetchBooks(searchTerm));
        }
    };

    return (
        <div className="home-container">

            <h1>Discover Your Next Book 📚</h1>
            <p>Search your favourite books and build your reading list.</p>

            <div className="search-box">
                <input
                    type="text"
                    placeholder="Search books..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                />

                <button onClick={handleSearch}>
                    Search
                </button>
            </div>

            {loading && <h3>Loading books...</h3>}

            {error && <p>{error}</p>}

            <div className="book-container">

                {books.map((book) => {

                    const isAdded = readingList.some(
                        (item) => item.key === book.key
                    );

                    return (
                        <div className="book-card" key={book.key}>

                            <img
                                src={
                                    book.cover_i
                                        ? `https://covers.openlibrary.org/b/id/${book.cover_i}-M.jpg`
                                        : 'https://placehold.co/150x200?text=No+Cover'
                                }
                                alt={book.title}
                            />

                            <h3>{book.title}</h3>

                            <p>
                                Author: {book.author_name?.[0] || 'Unknown'}
                            </p>

                            <p>
                                First Published: {book.first_publish_year || 'Unknown'}
                            </p>

                            <button
                                onClick={() => dispatch(addToReadingList(book))}
                                disabled={isAdded}
                            >
                                {isAdded ? 'Added ✓' : 'Add to Reading List'}
                            </button>

                        </div>
                    );
                })}

            </div>

        </div>
    );
}

export default Home;
