const express = require('express');
const imageController = require('../controllers/imageController');
const { upload } = require('../middleware/uploadMiddleware');

const router = express.Router();

router.get('/', imageController.listImages);
router.post('/upload', upload.single('image'), imageController.uploadImage);
router.get('/:id/download', imageController.downloadImage);
router.delete('/:id', imageController.deleteImage);

module.exports = router;
