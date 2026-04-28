const Pet = require('../models/Pet');
const User = require('../models/User');

const clamp = (val) => Math.min(Math.max(val, 0), 100);

setInterval(async () => {
    try {
        const pets = await Pet.find();
        for (let pet of pets) {
            pet.hunger = clamp(pet.hunger + 1);
            pet.energy = clamp(pet.energy - 1);
            pet.happiness = clamp(pet.happiness - 1);
            await pet.save();
        }
    } catch (err) {
        console.error("Błąd w interwale czasu:", err);
    }
}, 1000);

exports.getDashboard = async (req, res) => {
    const user = await User.findById(req.session.userId).populate('pet');
    res.render('pet/dashboard', { pet: user.pet, userEmail: user.email });
};

exports.getPetStatus = async (req, res) => {
    const user = await User.findById(req.session.userId).populate('pet');
    res.json(user.pet);
};

exports.createPet = async (req, res) => {
    const newPet = await Pet.create({ name: req.body.name });
    await User.findByIdAndUpdate(req.session.userId, { pet: newPet._id });
    res.redirect('/pet/dashboard');
};

exports.feed = async (req, res) => {
    const user = await User.findById(req.session.userId).populate('pet');
    user.pet.hunger = clamp(user.pet.hunger - 15);
    await user.pet.save();
    res.json(user.pet);
};

exports.play = async (req, res) => {
    const user = await User.findById(req.session.userId).populate('pet');
    user.pet.happiness = clamp(user.pet.happiness + 15);
    await user.pet.save();
    res.json(user.pet);
};

exports.sleep = async (req, res) => {
    const user = await User.findById(req.session.userId).populate('pet');
    user.pet.energy = clamp(user.pet.energy + 20);
    await user.pet.save();
    res.json(user.pet);
};