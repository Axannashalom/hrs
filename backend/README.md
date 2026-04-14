# Hotel Reservation System - Backend

A Node.js + Express backend for the Hotel Reservation System with MySQL database.

## Features

- User authentication (Login/Register)
- Room management
- Guest management
- Reservation management
- Payment tracking
- Daily reports generation
- RESTful API endpoints

## Prerequisites

- Node.js (v14 or higher)
- MySQL Server
- npm or yarn

## Setup Instructions

### 1. Install Dependencies

```bash
npm install
```

### 2. Configure Database

Update `.env` file with your MySQL credentials:

```env
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=HRS
DB_PORT=3306
PORT=5000
JWT_SECRET=your_jwt_secret_key
NODE_ENV=development
```

### 3. Create Database

Run the SQL schema to create tables:

```bash
mysql -u root -p < config/schema.sql
```

Or import it using MySQL Workbench.

### 4. Start the Server

```bash
npm start
```

For development with auto-reload:

```bash
npm run dev
```

The server will run on http://localhost:5000

## API Endpoints

### Authentication
- `POST /api/auth/login` - User login
- `POST /api/auth/register` - User registration

### Rooms
- `GET /api/rooms` - Get all rooms
- `GET /api/rooms/:roomNumber` - Get room by number
- `GET /api/rooms/available?checkInDate=YYYY-MM-DD&checkOutDate=YYYY-MM-DD` - Get available rooms
- `GET /api/rooms/categories` - Get room categories
- `POST /api/rooms` - Create new room
- `PUT /api/rooms/:roomNumber/status` - Update room status
- `DELETE /api/rooms/:roomNumber` - Delete room

### Guests
- `GET /api/guests` - Get all guests
- `GET /api/guests/:guestId` - Get guest by ID
- `POST /api/guests` - Create new guest
- `PUT /api/guests/:guestId` - Update guest
- `DELETE /api/guests/:guestId` - Delete guest

### Reservations
- `GET /api/reservations` - Get all reservations
- `GET /api/reservations/:reservationId` - Get reservation by ID
- `GET /api/reservations/report/daily?date=YYYY-MM-DD` - Get daily report
- `POST /api/reservations` - Create new reservation
- `PUT /api/reservations/:reservationId` - Update reservation
- `DELETE /api/reservations/:reservationId` - Delete reservation

### Payments
- `GET /api/payments` - Get all payments
- `GET /api/payments/:reservationId` - Get payments by reservation
- `POST /api/payments` - Record payment
- `PUT /api/payments/:paymentId` - Update payment
- `DELETE /api/payments/:paymentId` - Delete payment

## Default Credentials

```
Username: admin
Password: admin123
```

## Project Structure

```
backend-project/
├── config/
│   ├── database.js
│   └── schema.sql
├── controllers/
│   ├── authController.js
│   ├── guestController.js
│   ├── roomController.js
│   ├── reservationController.js
│   └── paymentController.js
├── models/
│   ├── User.js
│   ├── Guest.js
│   ├── Room.js
│   ├── Reservation.js
│   └── Payment.js
├── middleware/
│   └── auth.js
├── routes/
│   ├── authRoutes.js
│   ├── guestRoutes.js
│   ├── roomRoutes.js
│   ├── reservationRoutes.js
│   └── paymentRoutes.js
├── server.js
├── package.json
└── .env
```

## Troubleshooting

### Database Connection Error
- Check if MySQL is running
- Verify credentials in `.env`
- Ensure database exists

### Port Already in Use
- Change PORT in `.env` or kill process using the port

### CORS Errors
- Update CORS configuration in server.js if needed

## Author

Developed for National Practical Examination - TSS Software Development

## License

MIT
