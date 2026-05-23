import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, Link } from 'react-router-dom';
import AuthPage from './pages/AuthPage';
import TestPage from './pages/TestPage';
import EditPage from './pages/EditPage';
import ResultPage from './pages/ResultPage';

import logoImg from './assets/logo.png';

const Navbar = () => (
  <div className="navbar">
    <Link to="/test" onClick={() => {
      sessionStorage.removeItem('testAnswers');
      sessionStorage.removeItem('currentStatements');
    }}>
      <img src={logoImg} alt="PurpleZone Logo" style={{ height: '50px' }} />
    </Link>
  </div>
);

function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Navigate to="/auth" />} />
        <Route path="/auth" element={<AuthPage />} />
        <Route path="/test" element={<TestPage />} />
        <Route path="/edit" element={<EditPage />} />
        <Route path="/result" element={<ResultPage />} />
      </Routes>
    </Router>
  );
}

export default App;
