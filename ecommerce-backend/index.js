const express = require('express');
const dotenv = require('dotenv');
dotenv.config();
console.log("JWT SECRET LENGTH:", process.env.JWT_SECRET?.length);

const connectDB = require('./config/dbConnection');
const cors = require('cors');
connectDB();

const app = express();

app.use(express.json());
app.use(cors());
app.get('/', (req, res) => {
  res.send('E-Commerce API is running...');
});
app.use('/api/auth', require('./routes/authenticationRoutes'));

const productRoutes = require('./routes/productRoutes');
app.use('/api/products', productRoutes);

app.use('/api/orders', require('./routes/orderRoutes'));

app.use('/api/profile', require('./routes/userProfileRoutes'));
app.use('/api/analytics', require('./routes/analyticsRoutes'));
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});