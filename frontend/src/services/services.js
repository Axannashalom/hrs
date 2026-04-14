import api from './api';

export const authService = {
  login: (username, password) => api.post('/auth/login', { username, password }),
  register: (username, password, email) => api.post('/auth/register', { username, password, email }),
  logout: () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
  },
  getToken: () => localStorage.getItem('token'),
  setToken: (token) => localStorage.setItem('token', token),
  getUser: () => localStorage.getItem('user') ? JSON.parse(localStorage.getItem('user')) : null,
  setUser: (user) => localStorage.setItem('user', JSON.stringify(user)),
};

export const guestService = {
  createGuest: (data) => api.post('/guests', data),
  getAllGuests: () => api.get('/guests'),
  getGuestById: (id) => api.get(`/guests/${id}`),
  updateGuest: (id, data) => api.put(`/guests/${id}`, data),
  deleteGuest: (id) => api.delete(`/guests/${id}`),
};

export const roomService = {
  createRoom: (data) => api.post('/rooms', data),
  getAllRooms: () => api.get('/rooms'),
  getRoomByNumber: (roomNumber) => api.get(`/rooms/${roomNumber}`),
  getAvailableRooms: (checkInDate, checkOutDate) =>
    api.get('/rooms/available', { params: { checkInDate, checkOutDate } }),
  updateRoomStatus: (roomNumber, status) => api.put(`/rooms/${roomNumber}/status`, { status }),
  deleteRoom: (roomNumber) => api.delete(`/rooms/${roomNumber}`),
  getRoomCategories: () => api.get('/rooms/categories'),
};

export const reservationService = {
  createReservation: (data) => api.post('/reservations', data),
  getAllReservations: () => api.get('/reservations'),
  getReservationById: (id) => api.get(`/reservations/${id}`),
  updateReservation: (id, data) => api.put(`/reservations/${id}`, data),
  deleteReservation: (id) => api.delete(`/reservations/${id}`),
  getDailyReport: (date) => api.get('/reservations/report', { params: { date } }),
};

export const paymentService = {
  createPayment: (data) => api.post('/payments', data),
  getAllPayments: () => api.get('/payments'),
  getPaymentById: (id) => api.get(`/payments/${id}`),
  updatePayment: (id, data) => api.put(`/payments/${id}`, data),
  deletePayment: (id) => api.delete(`/payments/${id}`),
};