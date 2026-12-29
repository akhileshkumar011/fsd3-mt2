import { Routes, Route, Link } from 'react-router-dom';
import Navbar from './components/Navbar.jsx';
import Dashboard from './pages/Dashboard.jsx';
import ReportItem from './pages/ReportItem.jsx';
import BrowseItems from './pages/BrowseItems.jsx';
import ItemDetails from './pages/ItemDetails.jsx';

const name = import.meta.env.VITE_STUDENT_NAME || 'Akhlesh Kumar';
const roll = import.meta.env.VITE_ROLL_NUMBER || '2500320100131';

export default function App() {
  return (
    <>
      <Navbar />
      <main className="container">
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/report" element={<ReportItem />} />
          <Route path="/items" element={<BrowseItems />} />
          <Route path="/items/:id" element={<ItemDetails />} />
          <Route path="*" element={<p className="empty">Page not found. <Link to="/">Go to dashboard</Link></p>} />
        </Routes>
      </main>
      <footer className="footer">
        Developed by <strong>{name}</strong> · Roll No: <strong>{roll}</strong>
      </footer>
    </>
  );
}
