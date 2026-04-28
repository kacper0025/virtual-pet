const express = require('express');
const router = express.Router();
const petCtrl = require('../controllers/petcontroller');
const isAuth = require('../middleware/auth');

router.get('/dashboard', isAuth, petCtrl.getDashboard);
router.get('/status', isAuth, petCtrl.getPetStatus); // Do odświeżania statystyk
router.post('/create', isAuth, petCtrl.createPet);

router.post('/feed', isAuth, petCtrl.feed);
router.post('/play', isAuth, petCtrl.play);
router.post('/sleep', isAuth, petCtrl.sleep);

module.exports = router;