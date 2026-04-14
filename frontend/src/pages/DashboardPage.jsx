import React from 'react';
import { Link } from 'react-router-dom';
import { authService } from '../services/services';

const DashboardPage = ({ user }) => {
  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-gray-800">Welcome back, {user?.Username}!</h1>
        <p className="text-gray-600 mt-2">Hotel Reservation System Dashboard</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <Link to="/rooms" className="bg-white p-6 rounded-lg shadow-md border-l-4 border-blue-600 hover:shadow-lg transition">
          <h3 className="text-gray-600 text-sm font-medium">Quick Access</h3>
          <p className="text-2xl font-bold text-blue-600 mt-2">Rooms</p>
          <p className="text-gray-500 text-sm mt-2">Manage hotel rooms</p>
        </Link>

        <Link to="/guests" className="bg-white p-6 rounded-lg shadow-md border-l-4 border-green-600 hover:shadow-lg transition">
          <h3 className="text-gray-600 text-sm font-medium">Quick Access</h3>
          <p className="text-2xl font-bold text-green-600 mt-2">Guests</p>
          <p className="text-gray-500 text-sm mt-2">Guest information</p>
        </Link>

        <Link to="/reservations" className="bg-white p-6 rounded-lg shadow-md border-l-4 border-orange-600 hover:shadow-lg transition">
          <h3 className="text-gray-600 text-sm font-medium">Quick Access</h3>
          <p className="text-2xl font-bold text-orange-600 mt-2">Reservations</p>
          <p className="text-gray-500 text-sm mt-2">Manage bookings</p>
        </Link>

        <Link to="/payments" className="bg-white p-6 rounded-lg shadow-md border-l-4 border-purple-600 hover:shadow-lg transition">
          <h3 className="text-gray-600 text-sm font-medium">Quick Access</h3>
          <p className="text-2xl font-bold text-purple-600 mt-2">Payments</p>
          <p className="text-gray-500 text-sm mt-2">Track payments</p>
        </Link>
      </div>

      <div className="bg-white p-8 rounded-lg shadow-md">
        <h2 className="text-2xl font-bold text-gray-800 mb-6">System Information</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <h3 className="text-lg font-semibold text-gray-700 mb-2">Hotel Details</h3>
            <ul className="space-y-2 text-gray-600">
              <li><strong>Name:</strong> SmartStay Hotel</li>
              <li><strong>Location:</strong> Nyungwe District, Rwanda</li>
              <li><strong>Service:</strong> Room Reservations & Billing</li>
            </ul>
          </div>
          <div>
            <h3 className="text-lg font-semibold text-gray-700 mb-2">Your Role</h3>
            <p className="text-gray-600">
              <strong>Role:</strong> {user?.Role || 'Receptionist'}
            </p>
            <p className="text-gray-600 mt-2">
              <strong>Email:</strong> {user?.Email || 'N/A'}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;