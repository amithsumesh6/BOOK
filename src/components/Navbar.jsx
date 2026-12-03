
import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';

function Navbar() {

    const readingList = useSelector(
        (state) => state.books.readingList
    );

    return (
        <nav className="navbar">
            <h2>Book Library</h2>

            <div className="nav-links">
                <Link to="/">Home</Link>

                <Link to="/reading-list">
                    Reading List ({readingList.length})
                </Link>
            </div>
        </nav>
    );
}

export default Navbar;
