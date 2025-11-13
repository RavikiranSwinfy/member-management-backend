import React from 'react';
import { Link } from 'react-router-dom';

function Navbar() {
  return (
    <nav style={styles.nav}>
      <h2>Member Management</h2>
      <div>
        <Link to="/" style={styles.link}>Add Member</Link>
        <Link to="/members" style={styles.link}>View Members</Link>
      </div>
    </nav>
  );
}

const styles = {
  nav: {
    display: 'flex',
    justifyContent: 'space-between',
    padding: '1rem 2rem',
    backgroundColor: '#007bff',
    color: 'white'
  },
  link: {
    color: 'white',
    margin: '0 1rem',
    textDecoration: 'none'
  }
};

export default Navbar;