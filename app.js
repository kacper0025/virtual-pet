require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const session = require('express-session');
const path = require('path');

const app = express();

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

app.use(express.urlencoded({ extended: true }));
app.use(session({
    secret: 'super_secret_key_123',
    resave: false,
    saveUninitialized: false
}));

mongoose.connect(process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/virtualPet')
    .then(() => console.log("Połączono z MongoDB"))
    .catch(err => console.log(err));

const authRoutes = require('./routes/auth');
const petRoutes = require('./routes/pet');

app.use('/auth', authRoutes);
app.use('/pet', petRoutes);

app.get('/', (req, res) => {
    res.redirect('/pet/dashboard');
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Serwer na http://localhost:${PORT}`));