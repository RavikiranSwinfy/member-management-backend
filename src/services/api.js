import axios from 'axios';

const API_URL = 'http://127.0.0.1:8000/api';

export const getMembers = () => axios.get(`${API_URL}/members/`);
export const createMember = (data) => axios.post(`${API_URL}/members/`, data);
export const deleteMember = (id) => axios.delete(`${API_URL}/members/${id}/`);