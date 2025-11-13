import React, { useState } from 'react';
import { createMember } from '../services/api';

function AddMember() {
  const [formData, setFormData] = useState({
    name: '',
    role: '',
    village: '',
    report_manager: ''
  });
  const [message, setMessage] = useState('');
  const [messageType, setMessageType] = useState(''); // 'success' or 'error'

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await createMember(formData);
      console.log('Success:', response.data);
      setMessage('Member added successfully!');
      setMessageType('success');
      setFormData({ name: '', role: '', village: '', report_manager: '' });
      setTimeout(() => setMessage(''), 3000);
    } catch (error) {
      console.error('Error details:', error);
      console.error('Error response:', error.response);
      const errorMsg = error.response?.data?.detail || error.message || 'Error adding member';
      setMessage(`Error: ${errorMsg}`);
      setMessageType('error');
    }
  };

  return (
    <div style={styles.container}>
      <h2>Add New Member</h2>
      {message && (
        <div style={messageType === 'success' ? styles.successMessage : styles.errorMessage}>
          {message}
        </div>
      )}
      <form onSubmit={handleSubmit} style={styles.form}>
        <input
          type="text"
          name="name"
          placeholder="Name"
          value={formData.name}
          onChange={handleChange}
          required
          style={styles.input}
        />
        <input
          type="text"
          name="role"
          placeholder="Role"
          value={formData.role}
          onChange={handleChange}
          required
          style={styles.input}
        />
        <input
          type="text"
          name="village"
          placeholder="Village"
          value={formData.village}
          onChange={handleChange}
          required
          style={styles.input}
        />
        <input
          type="text"
          name="report_manager"
          placeholder="Report Manager"
          value={formData.report_manager}
          onChange={handleChange}
          required
          style={styles.input}
        />
        <button type="submit" style={styles.button}>Add Member</button>
      </form>
    </div>
  );
}

const styles = {
  container: { maxWidth: '600px', margin: '2rem auto', padding: '2rem' },
  form: { display: 'flex', flexDirection: 'column', gap: '1rem' },
  input: { padding: '0.5rem', fontSize: '1rem', border: '1px solid #ddd', borderRadius: '4px' },
  button: { padding: '0.75rem', backgroundColor: '#007bff', color: 'white', border: 'none', cursor: 'pointer', borderRadius: '4px', fontSize: '1rem' },
  successMessage: { padding: '0.5rem', backgroundColor: '#d4edda', color: '#155724', marginBottom: '1rem', borderRadius: '4px' },
  errorMessage: { padding: '0.5rem', backgroundColor: '#f8d7da', color: '#721c24', marginBottom: '1rem', borderRadius: '4px' }
};

export default AddMember;