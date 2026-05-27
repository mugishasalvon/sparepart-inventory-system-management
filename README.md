# 🏭 SpareParts Pro - Industrial Inventory Management System

A comprehensive spare parts inventory management system built with React.js frontend and Node.js backend, featuring automated stock tracking, session-based authentication, and real-time dashboard analytics.

## 🚀 Features

### 🔐 Authentication & Security
- **Secure Login System** with bcrypt password encryption
- **Session-based Authentication** with cookies
- **Protected Routes** with middleware authorization
- **Auto-logout** on session expiration

### 📊 Dashboard & Analytics
- **Real-time Statistics** with interactive report cards
- **Stock In/Out Tracking** with counts and totals
- **Inventory Overview** with current stock levels
- **Financial Summary** with value calculations
- **Recent Activity** monitoring (30-day window)
- **Low Stock Alerts** for items below threshold

### 📦 Spare Parts Management
- **Full CRUD Operations** (Create, Read, Update, Delete)
- **Auto-calculated Total Price** (Quantity × Unit Price)
- **Category Organization** for better inventory management
- **Real-time Inventory Updates** with stock movements

### 📥 Stock In Management
- **Automatic Stock-In Creation** when adding spare parts
- **Manual Stock-In Entries** for additional inventory
- **Quantity Tracking** with date stamps
- **Spare Part Reference** with detailed information display

### 📤 Stock Out Management
- **Stock Dispatch Tracking** with quantity and pricing
- **Automatic Inventory Deduction** on stock-out
- **Financial Tracking** with unit and total prices
- **Historical Records** with complete audit trail

## 🛠️ Technology Stack

### Frontend
- **React 19.2.6** - Modern UI framework
- **React Router DOM** - Client-side routing
- **Axios** - HTTP client for API calls
- **Vite** - Fast build tool and dev server
- **CSS3** - Custom styling with animations

### Backend
- **Node.js** - JavaScript runtime
- **Express.js** - Web application framework
- **MySQL2** - Database driver with promise support
- **bcryptjs** - Password hashing
- **express-session** - Session management
- **cookie-parser** - Cookie handling
- **CORS** - Cross-origin resource sharing

### Database
- **MySQL** - Relational database management
- **Auto-generated Columns** for calculated fields
- **Foreign Key Constraints** for data integrity
- **Date Functions** for time-based queries

## 📋 Prerequisites

Before running this application, make sure you have:

- **Node.js** (v14 or higher)
- **MySQL** (v5.7 or higher)
- **npm** or **yarn** package manager

## ⚡ Quick Start

### 1. Clone the Repository
```bash
git clone <repository-url>
cd natio
```

### 2. Database Setup
```sql
# Login to MySQL
mysql -u root -p

# Create database and tables
source backend/schema.sql
```

### 3. Backend Setup
```bash
cd backend
npm install
npm run seed    # Creates default user
npm run dev     # Starts backend server on port 5000
```

### 4. Frontend Setup
```bash
cd frontend
npm install
npm run dev     # Starts frontend server on port 5173
```

### 5. Access the Application
- **Frontend:** http://localhost:5173
- **Backend API:** http://localhost:5000
- **Login Credentials:** Contact administrator

## 📁 Project Structure

```
natio/
├── backend/
│   ├── routes/
│   │   ├── auth.js          # Authentication routes
│   │   ├── sparePart.js     # Spare parts CRUD
│   │   ├── stockIn.js       # Stock-in operations
│   │   ├── stockOut.js      # Stock-out operations
│   │   └── reports.js       # Dashboard analytics
│   ├── db.js                # Database connection
│   ├── server.js            # Express server setup
│   ├── schema.sql           # Database schema
│   ├── seed.js              # User seeding script
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── pages/
│   │   │   ├── Login.jsx        # Authentication page
│   │   │   ├── Dashboard.jsx    # Analytics dashboard
│   │   │   ├── SpareParts.jsx   # Parts management
│   │   │   ├── StockIn.jsx      # Incoming inventory
│   │   │   └── StockOut.jsx     # Outgoing inventory
│   │   ├── App.jsx              # Main application
│   │   ├── App.css              # Global styles
│   │   ├── api.js               # API configuration
│   │   └── main.jsx             # React entry point
│   └── package.json
└── README.md
```

## 🗄️ Database Schema

### Tables Overview
- **users** - Authentication and user management
- **spare_part** - Main inventory items with auto-calculated totals
- **stock_in** - Incoming inventory tracking
- **stock_out** - Outgoing inventory tracking

### Key Relationships
- Stock In/Out tables reference spare_part via foreign keys
- Auto-calculated fields for total prices and values
- Date tracking for all inventory movements

## 🔧 Configuration

### Database Configuration
Edit `backend/db.js` to match your MySQL setup:
```javascript
const pool = mysql.createPool({
  host: 'localhost',
  user: 'root',
  password: 'your_password',
  database: 'spare_parts_db',
});
```

### Environment Variables
Create `.env` files for production:
```bash
# Backend .env
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=spare_parts_db
SESSION_SECRET=your_secret_key
PORT=5000

# Frontend .env
VITE_API_URL=http://localhost:5000
```

## 📊 API Endpoints

### Authentication
- `POST /api/auth/login` - User login
- `POST /api/auth/logout` - User logout
- `GET /api/auth/me` - Check session

### Spare Parts
- `GET /api/spare-parts` - List all parts
- `POST /api/spare-parts` - Create new part (auto stock-in)
- `PUT /api/spare-parts/:id` - Update part
- `DELETE /api/spare-parts/:id` - Delete part

### Stock Management
- `GET /api/stock-in` - List stock-in records
- `POST /api/stock-in` - Manual stock-in entry
- `GET /api/stock-out` - List stock-out records
- `POST /api/stock-out` - Record stock-out

### Reports
- `GET /api/reports/dashboard` - Analytics data

## 🎨 UI Features

### Modern Design
- **Gradient Backgrounds** with industrial theme
- **Animated Icons** and floating spare parts imagery
- **Responsive Layout** for desktop and mobile
- **Interactive Cards** with hover effects

### User Experience
- **Real-time Updates** without page refresh
- **Loading States** with spinners and animations
- **Error Handling** with user-friendly messages
- **Form Validation** with instant feedback

## 🚀 Deployment

### Production Build
```bash
# Frontend
cd frontend
npm run build

# Backend
cd backend
npm start
```

### Docker Deployment
```dockerfile
# Example Dockerfile for backend
FROM node:16
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
EXPOSE 5000
CMD ["npm", "start"]
```

## 🔒 Security Features

- **Password Encryption** with bcrypt hashing
- **Session Management** with secure cookies
- **CORS Protection** for cross-origin requests
- **SQL Injection Prevention** with parameterized queries
- **Authentication Middleware** for protected routes

## 📈 Performance Optimizations

- **Database Indexing** on foreign keys and dates
- **Connection Pooling** for MySQL connections
- **Lazy Loading** for React components
- **Optimized Queries** with JOINs and aggregations
- **Caching** with session storage

## 🐛 Troubleshooting

### Common Issues

**Database Connection Error:**
```bash
# Check MySQL service
sudo service mysql start

# Verify credentials in db.js
# Ensure database exists
```

**Port Already in Use:**
```bash
# Kill process on port 5000
npx kill-port 5000

# Or use different port in server.js
```

**CORS Errors:**
```bash
# Verify frontend URL in server.js cors config
# Check API base URL in frontend/src/api.js
```

## 🤝 Contributing

1. Fork the repository
2. Create feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit changes (`git commit -m 'Add AmazingFeature'`)
4. Push to branch (`git push origin feature/AmazingFeature`)
5. Open Pull Request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 👥 Support

For support and questions:
- Create an issue in the repository
- Contact the development team
- Check the troubleshooting section

## 🎯 Future Enhancements

- [ ] **Barcode Scanning** for quick part identification
- [ ] **Email Notifications** for low stock alerts
- [ ] **Advanced Reporting** with charts and graphs
- [ ] **Multi-location Support** for warehouse management
- [ ] **API Documentation** with Swagger/OpenAPI
- [ ] **Unit Testing** with Jest and React Testing Library
- [ ] **Docker Compose** for easy deployment
- [ ] **Backup & Restore** functionality

---

**Built with ❤️ for Industrial Inventory Management**

*SpareParts Pro - Making inventory management efficient and reliable.*
