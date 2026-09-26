const express = require('express');
const router = express.Router();
const tripController = require('../controllers/tripController');
const authMiddleware = require('../middleware/authMiddleware');

//cac route can dang nhap
router.post('/', authMiddleware, tripController.createTrip);
router.get('/my-trips',authMiddleware, tripController.getUserTrips);
router.post('/add-places',authMiddleware, tripController.addPlaceToTrip);

//xem chi tiet chuyen di
router.get('/:id',tripController.getTripDetail);

module.exports = router;