import { Routes, Route, Link } from 'react-router-dom';
import CreateCrewmate from './pages/CreateCrewmate';
import Gallery from './pages/Gallery';
import CrewmateDetail from './pages/CrewmateDetail';
import EditCrewmate from './pages/EditCrewmate';
import './App.css';

function App() {
  return (
    <div>
      <nav>
        <Link to="/">Create</Link>
        <Link to="/gallery">Gallery</Link>
      </nav>
      <Routes>
        <Route path="/" element={<CreateCrewmate />} />
        <Route path="/gallery" element={<Gallery />} />
        <Route path="/crewmate/:id" element={<CrewmateDetail />} />
        <Route path="/edit/:id" element={<EditCrewmate />} />
      </Routes>
    </div>
  );
}

export default App;