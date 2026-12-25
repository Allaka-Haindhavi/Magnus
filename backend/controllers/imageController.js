const fs = require('fs');
const path = require('path');
const imageModel = require('../models/imageModel');
const { UPLOAD_DIR } = require('../middleware/uploadMiddleware');

async function listImages(req, res, next) {
  try {
    const images = await imageModel.findAll();
    res.json({ success: true, data: images, total: images.length });
  } catch (err) {
    next(err);
  }
}

async function uploadImage(req, res, next) {
  try {
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: 'Please select an image file to upload.',
      });
    }

    const customName = String(req.body.fileName || '').trim();
    const fallbackName = path.parse(req.file.originalname).name;
    const imageName = (customName || fallbackName || 'Image').slice(0, 200);

    const image = await imageModel.create({
      image_name: imageName,
      original_name: req.file.originalname,
      stored_name: req.file.filename,
      file_path: path.join('uploads', req.file.filename),
      file_type: req.file.mimetype,
      file_size: req.file.size,
    });

    res.status(201).json({
      success: true,
      message: 'Image uploaded successfully.',
      data: image,
    });
  } catch (err) {
    if (req.file && req.file.path && fs.existsSync(req.file.path)) {
      fs.unlink(req.file.path, () => {});
    }
    next(err);
  }
}

async function downloadImage(req, res, next) {
  try {
    const id = Number(req.params.id);
    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({ success: false, message: 'Invalid image ID.' });
    }

    const image = await imageModel.findById(id);
    if (!image) {
      return res.status(404).json({ success: false, message: 'Image not found.' });
    }

    const fullPath = path.join(UPLOAD_DIR, path.basename(image.stored_name));
    if (!fs.existsSync(fullPath)) {
      return res.status(404).json({ success: false, message: 'Image file missing on server.' });
    }

    const ext = path.extname(image.stored_name) || path.extname(image.original_name);
    const safeBase = image.image_name.replace(/[^a-zA-Z0-9_\- ]/g, '').trim() || 'image';
    const downloadName = safeBase.toLowerCase().endsWith(ext.toLowerCase())
      ? safeBase
      : `${safeBase}${ext}`;

    res.download(fullPath, downloadName);
  } catch (err) {
    next(err);
  }
}

async function deleteImage(req, res, next) {
  try {
    const id = Number(req.params.id);
    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({ success: false, message: 'Invalid image ID.' });
    }

    const image = await imageModel.findById(id);
    if (!image) {
      return res.status(404).json({ success: false, message: 'Image not found.' });
    }

    const deleted = await imageModel.remove(id);
    if (deleted) {
      const fullPath = path.join(UPLOAD_DIR, path.basename(image.stored_name));
      if (fs.existsSync(fullPath)) {
        fs.unlink(fullPath, () => {});
      }
    }

    res.json({ success: true, message: 'Image deleted successfully.' });
  } catch (err) {
    next(err);
  }
}

module.exports = { listImages, uploadImage, downloadImage, deleteImage };
