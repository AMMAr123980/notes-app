import api from './api';

export const noteService = {
  getNotes: (params) => api.get('/notes', { params }).then((res) => res.data),
  getNoteById: (id) => api.get(`/notes/${id}`).then((res) => res.data),
  createNote: (payload) => api.post('/notes', payload).then((res) => res.data),
  updateNote: (id, payload) => api.put(`/notes/${id}`, payload).then((res) => res.data),
  deleteNote: (id) => api.delete(`/notes/${id}`).then((res) => res.data),
};
