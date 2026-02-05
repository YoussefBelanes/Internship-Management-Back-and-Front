import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Login from './components/Login';
import PageEtudiant from './components/PageEtudiant';
import PageEncadrant from './components/PageEncadrant';
import PageAdmin from './components/PageAdmin';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/etudiant/:id" element={<PageEtudiant />} />
        <Route path="/encadrant/:id/projets" element={<PageEncadrant />} />
        <Route path="/admin" element={<PageAdmin />} />
      </Routes>
    </Router>
  );
}

export default App;
