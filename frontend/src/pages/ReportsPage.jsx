import React, { useState, useEffect } from 'react';
import { reservationService, paymentService } from '../services/services';

const ReportsPage = () => {
  const [reportData, setReportData] = useState({
    totalReservations: 0,
    totalRevenue: 0,
    occupancyRate: 0,
    recentReservations: [],
    recentPayments: [],
  });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchReportData();
  }, []);

  const fetchReportData = async () => {
    try {
      setLoading(true);

      // Fetch reservations and payments
      const [reservationsRes, paymentsRes] = await Promise.all([
        reservationService.getAllReservations(),
        paymentService.getAllPayments(),
      ]);

      const reservations = reservationsRes.data;
      const payments = paymentsRes.data;

      // Calculate metrics
      const totalReservations = reservations.length;
      const totalRevenue = payments.reduce((sum, payment) => sum + parseFloat(payment.Amount), 0);

      // Calculate occupancy rate (simplified - assuming 20 rooms total)
      const totalRooms = 20;
      const occupiedRooms = reservations.filter(r => r.Status === 'confirmed').length;
      const occupancyRate = totalRooms > 0 ? (occupiedRooms / totalRooms) * 100 : 0;

      // Get recent reservations (last 10)
      const recentReservations = reservations
        .sort((a, b) => new Date(b.CreatedAt) - new Date(a.CreatedAt))
        .slice(0, 10);

      // Get recent payments (last 10)
      const recentPayments = payments
        .sort((a, b) => new Date(b.PaymentDate) - new Date(a.PaymentDate))
        .slice(0, 10);

      setReportData({
        totalReservations,
        totalRevenue,
        occupancyRate: occupancyRate.toFixed(1),
        recentReservations,
        recentPayments,
      });
    } catch (error) {
      alert('Failed to fetch report data');
    } finally {
      setLoading(false);
    }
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
      <h1 className="text-3xl font-bold mb-6">Reports & Analytics</h1>

      {loading ? (
        <p className="text-center text-gray-500">Loading report data...</p>
      ) : (
        <>
          {/* Key Metrics */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <div className="bg-white rounded-lg shadow-md p-6">
              <h3 className="text-lg font-semibold text-gray-700 mb-2">Total Reservations</h3>
              <p className="text-3xl font-bold text-blue-600">{reportData.totalReservations}</p>
            </div>
            <div className="bg-white rounded-lg shadow-md p-6">
              <h3 className="text-lg font-semibold text-gray-700 mb-2">Total Revenue</h3>
              <p className="text-3xl font-bold text-green-600">{reportData.totalRevenue.toLocaleString()} RWF</p>
            </div>
            <div className="bg-white rounded-lg shadow-md p-6">
              <h3 className="text-lg font-semibold text-gray-700 mb-2">Occupancy Rate</h3>
              <p className="text-3xl font-bold text-purple-600">{reportData.occupancyRate}%</p>
            </div>
          </div>

          {/* Recent Reservations */}
          <div className="bg-white rounded-lg shadow-md p-6 mb-6">
            <h2 className="text-xl font-bold mb-4">Recent Reservations</h2>
            <div className="overflow-x-auto">
              <table className="min-w-full">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Guest</th>
                    <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Room</th>
                    <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Check-in</th>
                    <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {reportData.recentReservations.map((reservation) => (
                    <tr key={reservation.ReservationID} className="hover:bg-gray-50">
                      <td className="px-4 py-2">{reservation.GuestName}</td>
                      <td className="px-4 py-2">Room {reservation.RoomNumber}</td>
                      <td className="px-4 py-2">{new Date(reservation.CheckInDate).toLocaleDateString()}</td>
                      <td className="px-4 py-2">
                        <span className={`inline-block px-2 py-1 rounded text-white text-xs font-bold ${getStatusColor(reservation.Status)}`}>
                          {reservation.Status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Recent Payments */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-xl font-bold mb-4">Recent Payments</h2>
            <div className="overflow-x-auto">
              <table className="min-w-full">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Guest</th>
                    <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Amount</th>
                    <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Method</th>
                    <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Date</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {reportData.recentPayments.map((payment) => (
                    <tr key={payment.PaymentID} className="hover:bg-gray-50">
                      <td className="px-4 py-2">{payment.GuestName}</td>
                      <td className="px-4 py-2 font-semibold">{payment.Amount} RWF</td>
                      <td className="px-4 py-2">
                        <span className={`inline-block px-2 py-1 rounded text-white text-xs font-bold ${getPaymentMethodColor(payment.PaymentMethod)}`}>
                          {payment.PaymentMethod.replace('_', ' ')}
                        </span>
                      </td>
                      <td className="px-4 py-2">{new Date(payment.PaymentDate).toLocaleDateString()}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default ReportsPage;