const express = require('express');
const router = express.Router;
const guideController = require('../controllers/guideController');
//khong yeu cau dang nhap de xem so tay huong dan

router.get('/guides', guideController.getAllGuides);
router.post('/', guideController.createGuide);

router.get('/:id',guideController.getGuideDetail);

module.exports = router;