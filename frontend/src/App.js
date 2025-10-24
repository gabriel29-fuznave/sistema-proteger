import React from 'react';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import Tarefas from './pages/Tarefas';
export default function App() {
  return (
    <BrowserRouter>
      <nav style={{ padding: 10, background: '#f3f4f6' }}>
        <Link to="/">Home</Link> | <Link to="/tarefas">Tarefas</Link>
      </nav>
      <Routes>
        <Route path="/" element={<h2 style={{ padding: 20 }}>Proteger Plus v2</h2>} />
        <Route path="/tarefas" element={<Tarefas />} />
      </Routes>
    </BrowserRouter>
  );
}
