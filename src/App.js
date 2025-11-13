import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import AddMember from './components/AddMember';
import MemberList from './components/MemberList';

function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<AddMember />} />
        <Route path="/members" element={<MemberList />} />
      </Routes>
    </Router>
  );
}

export default App;