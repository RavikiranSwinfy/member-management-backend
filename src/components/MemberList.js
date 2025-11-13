import React, { useState, useEffect } from 'react';
import { getMembers, deleteMember } from '../services/api';

function MemberList() {
  const [members, setMembers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchMembers();
  }, []);

  const fetchMembers = async () => {
    try {
      const response = await getMembers();
      setMembers(response.data);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching members:', error);
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this member?')) {
      try {
        await deleteMember(id);
        fetchMembers();
      } catch (error) {
        console.error('Error deleting member:', error);
      }
    }
  };

  if (loading) return <div>Loading...</div>;

  return (
    <div style={styles.container}>
      <h2>Members List</h2>
      <table style={styles.table}>
        <thead>
          <tr>
            <th style={styles.th}>Name</th>
            <th style={styles.th}>Role</th>
            <th style={styles.th}>Village</th>
            <th style={styles.th}>Report Manager</th>
            <th style={styles.th}>Actions</th>
          </tr>
        </thead>
        <tbody>
          {members.map((member) => (
            <tr key={member.id}>
              <td style={styles.td}>{member.name}</td>
              <td style={styles.td}>{member.role}</td>
              <td style={styles.td}>{member.village}</td>
              <td style={styles.td}>{member.report_manager}</td>
              <td style={styles.td}>
                <button onClick={() => handleDelete(member.id)} style={styles.deleteBtn}>
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

const styles = {
  container: { maxWidth: '1200px', margin: '2rem auto', padding: '2rem' },
  table: { width: '100%', borderCollapse: 'collapse' },
  th: { backgroundColor: '#007bff', color: 'white', padding: '0.75rem', textAlign: 'left' },
  td: { padding: '0.75rem', borderBottom: '1px solid #ddd' },
  deleteBtn: { backgroundColor: '#dc3545', color: 'white', border: 'none', padding: '0.5rem 1rem', cursor: 'pointer' }
};

export default MemberList;