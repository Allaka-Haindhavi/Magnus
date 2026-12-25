import React, { useEffect, useRef, useState } from 'react';
import { Download, Image as ImageIcon, Upload, X } from 'lucide-react';
import ContentHeader from '../../components/ContentHeader';
import AlertBanner from '../../components/AlertBanner';
import ConfirmModal from '../../components/ConfirmModal';
import {
  deleteImage,
  fetchImages,
  getImageDownloadUrl,
  getImagePreviewUrl,
  uploadImage,
} from '../../services/imageService';

const ALLOWED_TYPES = ['image/jpeg', 'image/jpg', 'image/png', 'image/gif', 'image/webp'];
const ALLOWED_EXTS = ['.jpg', '.jpeg', '.png', '.gif', '.webp'];
const MAX_SIZE_BYTES = 5 * 1024 * 1024;

function formatBytes(bytes) {
  if (!bytes) return '0 B';
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

export default function ImagesPage() {
  const [images, setImages] = useState([]);
  const [selectedFile, setSelectedFile] = useState(null);
  const [fileName, setFileName] = useState('');
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [alert, setAlert] = useState({ type: '', message: '' });
  const [imageToDelete, setImageToDelete] = useState(null);
  const fileInputRef = useRef(null);

  const loadImages = async () => {
    try {
      setLoading(true);
      const res = await fetchImages();
      setImages(res.data || []);
    } catch (err) {
      setAlert({ type: 'danger', message: err.message || 'Failed to load images.' });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadImages();
  }, []);

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) {
      setSelectedFile(null);
      return;
    }

    const lowerName = file.name.toLowerCase();
    const mime = String(file.type || '').toLowerCase();
    const hasValidExt = ALLOWED_EXTS.some((ext) => lowerName.endsWith(ext));
    if (!hasValidExt || (mime && !ALLOWED_TYPES.includes(mime))) {
      setAlert({
        type: 'danger',
        message: 'Invalid file type. Please select a JPG, JPEG, PNG, GIF, or WebP image.',
      });
      e.target.value = '';
      setSelectedFile(null);
      return;
    }

    if (file.size > MAX_SIZE_BYTES) {
      setAlert({
        type: 'danger',
        message: 'File size exceeds the 5 MB limit. Please choose a smaller image.',
      });
      e.target.value = '';
      setSelectedFile(null);
      return;
    }

    setAlert({ type: '', message: '' });
    setSelectedFile(file);
    if (!fileName.trim()) {
      const base = file.name.replace(/\.[^/.]+$/, '');
      setFileName(base);
    }
  };

  const handleUpload = async (e) => {
    e.preventDefault();
    if (!selectedFile) {
      setAlert({ type: 'danger', message: 'Please choose an image file before uploading.' });
      return;
    }

    try {
      setUploading(true);
      setAlert({ type: '', message: '' });
      const res = await uploadImage({ file: selectedFile, fileName });
      setAlert({ type: 'success', message: res.message || 'Image uploaded successfully.' });
      setSelectedFile(null);
      setFileName('');
      if (fileInputRef.current) {
        fileInputRef.current.value = '';
      }
      await loadImages();
    } catch (err) {
      setAlert({ type: 'danger', message: err.message || 'Image upload failed.' });
    } finally {
      setUploading(false);
    }
  };

  const handleConfirmDelete = async () => {
    if (!imageToDelete) return;
    const target = imageToDelete;
    setImageToDelete(null);

    try {
      const res = await deleteImage(target.id);
      setAlert({ type: 'success', message: res.message || 'Image deleted successfully.' });
      setImages((prev) => prev.filter((img) => img.id !== target.id));
    } catch (err) {
      setAlert({ type: 'danger', message: err.message || 'Failed to delete image.' });
    }
  };

  return (
    <>
      <ContentHeader
        title="Uploading/Downloading Image"
        breadcrumbs={[{ label: 'More' }, { label: 'Images' }]}
      />
      <section className="magnus-content">
        <div className="magnus-nav-tabs-custom">
          <ul className="magnus-nav-tabs">
            <li className="active">
              <button type="button">Image</button>
            </li>
          </ul>
          <div className="magnus-tab-content">
            <AlertBanner
              type={alert.type}
              message={alert.message}
              onClose={() => setAlert({ type: '', message: '' })}
            />

            {/* Upload Form */}
            <form onSubmit={handleUpload} className="mb-4 pb-4 border-bottom">
              <div className="row g-3 align-items-end">
                <div className="col-12 col-md-5">
                  <label htmlFor="image-file-input" className="magnus-form-label">
                    Select File
                  </label>
                  <input
                    ref={fileInputRef}
                    id="image-file-input"
                    type="file"
                    accept=".jpg,.jpeg,.png,.gif,.webp,image/jpeg,image/png,image/gif,image/webp"
                    className="form-control form-control-sm"
                    style={{ height: '36px', lineHeight: '24px' }}
                    onChange={handleFileChange}
                  />
                </div>
                <div className="col-12 col-md-4">
                  <label htmlFor="image-name-input" className="magnus-form-label">
                    File Name
                  </label>
                  <input
                    id="image-name-input"
                    type="text"
                    className="magnus-form-control"
                    placeholder="Enter custom file name"
                    value={fileName}
                    onChange={(e) => setFileName(e.target.value)}
                  />
                </div>
                <div className="col-12 col-md-3">
                  <button
                    type="submit"
                    className="btn-magnus btn-magnus-success w-100"
                    style={{ height: '36px' }}
                    disabled={uploading}
                  >
                    <Upload size={15} />
                    <span>{uploading ? 'Uploading...' : 'Upload'}</span>
                  </button>
                </div>
              </div>
              <small className="text-muted d-block mt-2">
                Supported formats: JPG, JPEG, PNG, GIF, WebP (max size: 5 MB).
              </small>
            </form>

            {/* Uploaded Images List */}
            <div className="d-flex align-items-center justify-content-between mb-3">
              <h5 className="mb-0" style={{ fontSize: '17px', fontWeight: 500, color: '#333' }}>
                List Of Images
              </h5>
              <span className="text-muted" style={{ fontSize: '13px' }}>
                {images.length} {images.length === 1 ? 'image' : 'images'}
              </span>
            </div>

            {loading ? (
              <div className="text-center text-muted py-5">Loading images...</div>
            ) : images.length === 0 ? (
              <div
                className="text-center text-muted py-5"
                style={{ background: '#fafafa', border: '1px dashed #d2d6de', borderRadius: '3px' }}
              >
                <ImageIcon size={36} className="mb-2 opacity-50" />
                <p className="mb-0">No images uploaded yet. Choose a file above to get started.</p>
              </div>
            ) : (
              <div className="row g-3">
                {images.map((image) => (
                  <div key={image.id} className="col-12 col-sm-6 col-md-4 col-lg-3">
                    <div className="image-card">
                      <div className="image-card-header">
                        <span className="image-card-title" title={image.image_name}>
                          {image.image_name}
                        </span>
                        <button
                          type="button"
                          className="image-card-delete"
                          title="Delete image"
                          aria-label={`Delete ${image.image_name}`}
                          onClick={() => setImageToDelete(image)}
                        >
                          <X size={16} strokeWidth={2.5} />
                        </button>
                      </div>
                      <div className="image-card-preview">
                        <img
                          src={getImagePreviewUrl(image)}
                          alt={image.image_name}
                          loading="lazy"
                        />
                      </div>
                      <div className="image-card-footer">
                        <span className="text-muted">{formatBytes(image.file_size)}</span>
                        <a
                          href={getImageDownloadUrl(image)}
                          className="d-inline-flex align-items-center gap-1 fw-semibold"
                        >
                          <Download size={13} />
                          <span>Download</span>
                        </a>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>

      <ConfirmModal
        isOpen={Boolean(imageToDelete)}
        title="Delete Image"
        message={
          imageToDelete
            ? `Are you sure you want to delete "${imageToDelete.image_name}"?`
            : ''
        }
        confirmText="Delete"
        cancelText="Cancel"
        confirmVariant="danger"
        onConfirm={handleConfirmDelete}
        onCancel={() => setImageToDelete(null)}
      />
    </>
  );
}
