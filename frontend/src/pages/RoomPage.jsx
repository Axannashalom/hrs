import React, { useState, useEffect } from 'react';
import { roomService } from '../services/services';
import Modal from '../components/Modal';

const RoomPage = () => {
  const [rooms, setRooms] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState({
    roomNumber: '',
    categoryId: '',
  });

  useEffect(() => {
    fetchRooms();
    fetchCategories();
  }, []);

  const fetchRooms = async () => {
    try {
      setLoading(true);
      const response = await roomService.getAllRooms();
      setRooms(response.data);
    } catch (error) {
      alert('Failed to fetch rooms');
    } finally {
      setLoading(false);
    }
  };

  const fetchCategories = async () => {
    try {
      const response = await roomService.getRoomCategories();
      setCategories(response.data);
    } catch (error) {
      alert('Failed to fetch categories');
    }
  };

  const handleOpenModal = () => {
    setFormData({ roomNumber: '', categoryId: '' });
    setIsModalOpen(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await roomService.createRoom(formData);
      alert('Room created successfully');
      setIsModalOpen(false);
      fetchRooms();
    } catch (error) {
      alert('Failed to save room');
    }
  };

  const handleDelete = async (roomNumber) => {
    if (window.confirm('Are you sure you want to delete this room?')) {
      try {
        await roomService.deleteRoom(roomNumber);
        alert('Room deleted successfully');
        fetchRooms();
      } catch (error) {
        alert('Failed to delete room');
      }
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <div className="flex flex-col lg:flex-row lg:justify-between lg:items-center mb-6 gap-4">
        <h1 className="text-3xl font-bold">Rooms</h1>
        <button
          onClick={handleOpenModal}
          className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg transition"
        >
          Add New Room
        </button>
      </div>

      {loading ? (
        <p className="text-center text-gray-500">Loading rooms...</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {rooms.map((room) => (
            <div key={room.RoomNumber} className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition">
              <h3 className="text-lg font-bold">Room {room.RoomNumber}</h3>
              <p className="text-gray-600">{room.CategoryName}</p>
              <p className="text-sm text-gray-500">Price: {room.PricePerNight} RWF/night</p>
              <p className="text-sm mt-2">
                <span className={`inline-block px-2 py-1 rounded text-white text-xs font-bold ${
                  room.Status === 'available' ? 'bg-green-600' : 'bg-red-600'
                }`}>
                  {room.Status}
                </span>
              </p>
              <div className="mt-4">
                <button
                  onClick={() => handleDelete(room.RoomNumber)}
                  className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded transition"
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      <Modal
        isOpen={isModalOpen}
        title="Add New Room"
        onClose={() => setIsModalOpen(false)}
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-1">Room Number *</label>
            <input
              type="text"
              name="roomNumber"
              value={formData.roomNumber}
              onChange={handleChange}
              required
              className="w-full border border-gray-300 rounded px-3 py-2"
              placeholder="e.g., 101, 102"
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Category *</label>
            <select
              name="categoryId"
              value={formData.categoryId}
              onChange={handleChange}
              required
              className="w-full border border-gray-300 rounded px-3 py-2"
            >
              <option value="">Select a category</option>
              {categories.map((cat) => (
                <option key={cat.CategoryID} value={cat.CategoryID}>
                  {cat.CategoryName} - {cat.BasePrice} RWF
                </option>
              ))}
            </select>
          </div>
          <div className="flex gap-3 pt-4">
            <button
              type="submit"
              className="flex-1 bg-blue-600 hover:bg-blue-700 text-white py-2 rounded transition"
            >
              Create Room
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

export default RoomPage;