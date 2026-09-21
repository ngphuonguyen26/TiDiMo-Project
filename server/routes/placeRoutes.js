const express = require('express');
const router = express.Router();
const placeController = require('../controllers/placeController');

//khi goi GET /api/places => chay ham getAllPlaces
router.get('/', placeController.getAllPlaces);

module.exports = router;