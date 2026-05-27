const express = require('express');
const session = require('express-session');
const cookieParser = require('cookie-parser');
const cors = require('cors');

const app = express();

app.use(cors({ origin: 'http://localhost:5173', credentials: true }));
app.use(express.json());
app.use(cookieParser());
app.use(session({
  secret: 'spare_parts_secret_key',
  resave: false,
  saveUninitialized: false,
  cookie: { httpOnly: true, maxAge: 86400000 }
}));

const authMiddleware = (req, res, next) => {
  if (req.session.userId) return next();
  res.status(401).json({ error: 'Unauthorized' });
};

app.use('/api/auth', require('./routes/auth'));
app.use('/api/spare-parts', authMiddleware, require('./routes/sparePart'));
app.use('/api/stock-in', authMiddleware, require('./routes/stockIn'));
app.use('/api/stock-out', authMiddleware, require('./routes/stockOut'));
app.use('/api/reports', authMiddleware, require('./routes/reports'));

app.listen(5000, () => console.log('Server running on http://localhost:5000'));
