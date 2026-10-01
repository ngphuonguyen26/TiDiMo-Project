const express = require('express');
const router = express.Router();
const guideController = require('../controllers/guideController');
const authMiddleware = require('../middleware/authMiddleware');
//khong yeu cau dang nhap de xem so tay huong dan

router.get('/', guideController.getAllGuides);
router.post('/',authMiddleware, guideController.createGuide);

router.get('/:id',guideController.getGuideDetail);

module.exports = router;