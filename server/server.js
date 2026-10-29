const express = require('express');
const cors = require('cors');
const authRoutes = require('./routes/authRoutes');
require('dotenv').config();



//goi file ket noi database de kich hoat kiem tra
require('./config/db');

//add2: import route dia diem
const placeRoutes = require('./routes/placeRoutes')

const tripRoutes = require('./routes/tripRoutes');

const guideRoutes = require('./routes/guideRoutes')
//add3: import router so tay huong dan

const app = express();

app.use(cors()); //cho phep react goi api ma ko bi chan loi
app.use(express.json()); //server doc file json gui len tu client

app.use('/api/auth', authRoutes);

app.use('/api/places', placeRoutes);  //    http://localhost:5000/api/places

app.use('/api/trips', tripRoutes); //   http://localhost:5000/api/trips

app.use('/api/guides', guideRoutes); //http://localhost:5000/api/guides

const userRoutes = require('./routes/userRoutes');
app.use('/api/users', userRoutes);

app.get('/', (req, res) => {
    res.send('Server dang chay!');
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`Server dang chay tai http://localhost:${PORT}`);
});