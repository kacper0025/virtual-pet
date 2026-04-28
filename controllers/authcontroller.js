const User = require('../models/User');
const bcrypt = require('bcryptjs');

exports.register = async (req, res) => {
    try {
        const { email, password } = req.body;
        const hashedPassword = await bcrypt.hash(password, 10);
        await User.create({ email, password: hashedPassword });
        res.redirect('/auth/login');
    } catch (err) {
        res.status(400).send("Błąd: Email może być już zajęty.");
    }
};

exports.login = async (req, res) => {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    if (user && await bcrypt.compare(password, user.password)) {
        req.session.userId = user._id;
        res.redirect('/pet/dashboard');
    } else {
        res.send("Niepoprawne dane logowania");
    }
};

exports.logout = (req, res) => {
    req.session.destroy(() => res.redirect('/auth/login'));
};