import React, { useState, useEffect } from 'react';
import { reservationService, guestService, roomService } from '../services/services';
import Modal from '../components/Modal';

const ReservationPage = () => {
  const [reservations, setReservations] = useState([]);
  const [guests, setGuests] = useState([]);
  const [rooms, setRooms] = useState([]);
  const [loading, setLoading] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState({
    guestId: '',
    roomNumber: '',
    checkInDate: '',
    checkOutDate: '',
    numberOfGuests: 1,
  });

  useEffect(() => {
    fetchReservations();
    fetchGuests();
    fetchRooms();
  }, []);

  const fetchReservations = async () => {
    try {
      setLoading(true);
      const response = await reservationService.getAllReservations();
      setReservations(response.data);
    } catch (error) {
      alert('Failed to fetch reservations');
    } finally {
      setLoading(false);
    }
  };

  const fetchGuests = async () => {
    try {
      const response = await guestService.getAllGuests();
      setGuests(response.data);
    } catch (error) {
      alert('Failed to fetch guests');
    }
  };

  const fetchRooms = async () => {
    try {
      const response = await roomService.getAllRooms();
      setRooms(response.data.filter(room => room.Status === 'available'));
    } catch (error) {
      alert('Failed to fetch rooms');
    }
  };

  const handleOpenModal = () => {
    setFormData({ guestId: '', roomNumber: '', checkInDate: '', checkOutDate: '', numberOfGuests: 1 });
    setIsModalOpen(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await reservationService.createReservation(formData);
      alert('Reservation created successfully');
      setIsModalOpen(false);
      fetchReservations();
      fetchRooms(); // Refresh available rooms
    } catch (error) {
      alert('Failed to save reservation');
    }
  };

  const handleCancel = async (reservationId) => {
    if (window.confirm('Are you sure you want to cancel this reservation?')) {
      try {
        await reservationService.cancelReservation(reservationId);
        alert('Reservation cancelled successfully');
        fetchReservations();
        fetchRooms(); // Refresh available rooms
      } catch (error) {
        alert('Failed to cancel reservation');
      }
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const getStatusColor = (status) => {
    switch (status.toLowerCase()) {
      case 'confirmed': return 'bg-green-600';
      case 'cancelled': return 'bg-red-600';
      case 'checked_in': return 'bg-blue-600';
      case 'checked_out': return 'bg-gray-600';
      default: return 'bg-yellow-600';
    }
  };

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <div className="flex flex-col lg:flex-row lg:justify-between lg:items-center mb-6 gap-4">
        <h1 className="text-3xl font-bold">Reservations</h1>
        <button
          onClick={handleOpenModal}
          className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg transition"
        >
          New Reservation
        </button>
      </div>

      {loading ? (
        <p className="text-center text-gray-500">Loading reservations...</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="min-w-full bg-white rounded-lg shadow-md">
            <thead className="bg-gray-100">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Guest</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Room</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Check-in</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Check-out</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {reservations.map((reservation) => (
                <tr key={reservation.ReservationID} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    {reservation.GuestName}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    Room {reservation.RoomNumber}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    {new Date(reservation.CheckInDate).toLocaleDateString()}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    {new Date(reservation.CheckOutDate).toLocaleDateString()}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`inline-block px-2 py-1 rounded text-white text-xs font-bold ${getStatusColor(reservation.Status)}`}>
                      {reservation.Status}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    {reservation.Status === 'confirmed' && (
                      <button
                        onClick={() => handleCancel(reservation.ReservationID)}
                        className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded transition"
                      >
                        Cancel
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <Modal
        isOpen={isModalOpen}
        title="New Reservation"
        onClose={() => setIsModalOpen(false)}
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-1">Guest *</label>
            <select
              name="guestId"
              value={formData.guestId}
              onChange={handleChange}
              required
              className="w-full border border-gray-300 rounded px-3 py-2"
            >
              <option value="">Select a guest</option>
              {guests.map((guest) => (
                <option key={guest.GuestID} value={guest.GuestID}>
                  {guest.FirstName} {guest.LastName} - {guest.Email}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Room *</label>
            <select
              name="roomNumber"
              value={formData.roomNumber}
              onChange={handleChange}
              required
              className="w-full border border-gray-300 rounded px-3 py-2"
            >
              <option value="">Select a room</option>
              {rooms.map((room) => (
                <option key={room.RoomNumber} value={room.RoomNumber}>
                  Room {room.RoomNumber} - {room.CategoryName} ({room.PricePerNight} RWF/night)
                </option>
              ))}
            </select>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-1">Check-in Date *</label>
              <input
                type="date"
                name="checkInDate"
                value={formData.checkInDate}
                onChange={handleChange}
                required
                min={new Date().toISOString().split('T')[0]}
                className="w-full border border-gray-300 rounded px-3 py-2"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Check-out Date *</label>
              <input
                type="date"
                name="checkOutDate"
                value={formData.checkOutDate}
                onChange={handleChange}
                required
                min={formData.checkInDate || new Date().toISOString().split('T')[0]}
                className="w-full border border-gray-300 rounded px-3 py-2"
              />
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Number of Guests *</label>
            <input
              type="number"
              name="numberOfGuests"
              value={formData.numberOfGuests}
              onChange={handleChange}
              required
              min="1"
              className="w-full border border-gray-300 rounded px-3 py-2"
            />
          </div>
          <div className="flex gap-3 pt-4">
            <button
              type="submit"
              className="flex-1 bg-blue-600 hover:bg-blue-700 text-white py-2 rounded transition"
            >
              Create Reservation
            </button>
            <button
              type="button"
              onClick={() => setIsModalOpen(false)}
              className="flex-1 bg-gray-300 hover:bg-gray-400 py-2 rounded transition"
            >
              Cancel
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
};

export default ReservationPage;