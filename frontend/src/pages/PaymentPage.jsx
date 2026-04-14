import React, { useState, useEffect } from 'react';
import { paymentService, reservationService } from '../services/services';
import Modal from '../components/Modal';

const PaymentPage = () => {
  const [payments, setPayments] = useState([]);
  const [reservations, setReservations] = useState([]);
  const [loading, setLoading] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState({
    reservationId: '',
    amount: '',
    paymentMethod: 'cash',
    paymentDate: new Date().toISOString().split('T')[0],
  });

  useEffect(() => {
    fetchPayments();
    fetchReservations();
  }, []);

  const fetchPayments = async () => {
    try {
      setLoading(true);
      const response = await paymentService.getAllPayments();
      setPayments(response.data);
    } catch (error) {
      alert('Failed to fetch payments');
    } finally {
      setLoading(false);
    }
  };

  const fetchReservations = async () => {
    try {
      const response = await reservationService.getAllReservations();
      // Only show confirmed reservations that don't have payments yet
      setReservations(response.data.filter(res => res.Status === 'confirmed'));
    } catch (error) {
      alert('Failed to fetch reservations');
    }
  };

  const handleOpenModal = () => {
    setFormData({
      reservationId: '',
      amount: '',
      paymentMethod: 'cash',
      paymentDate: new Date().toISOString().split('T')[0]
    });
    setIsModalOpen(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await paymentService.createPayment(formData);
      alert('Payment recorded successfully');
      setIsModalOpen(false);
      fetchPayments();
      fetchReservations(); // Refresh available reservations
    } catch (error) {
      alert('Failed to record payment');
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const getPaymentMethodColor = (method) => {
    switch (method.toLowerCase()) {
      case 'cash': return 'bg-green-600';
      case 'card': return 'bg-blue-600';
      case 'bank_transfer': return 'bg-purple-600';
      default: return 'bg-gray-600';
    }
  };

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <div className="flex flex-col lg:flex-row lg:justify-between lg:items-center mb-6 gap-4">
        <h1 className="text-3xl font-bold">Payments</h1>
        <button
          onClick={handleOpenModal}
          className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg transition"
        >
          Record Payment
        </button>
      </div>

      {loading ? (
        <p className="text-center text-gray-500">Loading payments...</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="min-w-full bg-white rounded-lg shadow-md">
            <thead className="bg-gray-100">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Reservation</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Guest</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Amount</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Method</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Date</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {payments.map((payment) => (
                <tr key={payment.PaymentID} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    #{payment.ReservationID}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    {payment.GuestName}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap font-semibold">
                    {payment.Amount} RWF
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`inline-block px-2 py-1 rounded text-white text-xs font-bold ${getPaymentMethodColor(payment.PaymentMethod)}`}>
                      {payment.PaymentMethod.replace('_', ' ')}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    {new Date(payment.PaymentDate).toLocaleDateString()}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <Modal
        isOpen={isModalOpen}
        title="Record Payment"
        onClose={() => setIsModalOpen(false)}
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-1">Reservation *</label>
            <select
              name="reservationId"
              value={formData.reservationId}
              onChange={handleChange}
              required
              className="w-full border border-gray-300 rounded px-3 py-2"
            >
              <option value="">Select a reservation</option>
              {reservations.map((reservation) => (
                <option key={reservation.ReservationID} value={reservation.ReservationID}>
                  #{reservation.ReservationID} - {reservation.GuestName} (Room {reservation.RoomNumber})
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Amount (RWF) *</label>
            <input
              type="number"
              name="amount"
              value={formData.amount}
              onChange={handleChange}
              required
              min="0"
              step="0.01"
              className="w-full border border-gray-300 rounded px-3 py-2"
              placeholder="Enter payment amount"
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Payment Method *</label>
            <select
              name="paymentMethod"
              value={formData.paymentMethod}
              onChange={handleChange}
              required
              className="w-full border border-gray-300 rounded px-3 py-2"
            >
              <option value="cash">Cash</option>
              <option value="card">Card</option>
              <option value="bank_transfer">Bank Transfer</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Payment Date *</label>
            <input
              type="date"
              name="paymentDate"
              value={formData.paymentDate}
              onChange={handleChange}
              required
              max={new Date().toISOString().split('T')[0]}
              className="w-full border border-gray-300 rounded px-3 py-2"
            />
          </div>
          <div className="flex gap-3 pt-4">
            <button
              type="submit"
              className="flex-1 bg-blue-600 hover:bg-blue-700 text-white py-2 rounded transition"
            >
              Record Payment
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

export default PaymentPage;