
import { BrowserRouter, Routes, Route } from 'react-router-dom';

import Home from './pages/Home';
import Navbar from './components/Navbar';
import ReadingList from './components/ReadingList';

function App() {
    return (
        <BrowserRouter>
            <Navbar />

            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/reading-list" element={<ReadingList />} />
            </Routes>
        </BrowserRouter>
    );
}

export default App;
