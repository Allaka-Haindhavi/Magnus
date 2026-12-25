import { apiRequest, getAssetUrl } from './api';

export async function fetchImages() {
  return apiRequest('/api/images');
}

export async function uploadImage({ file, fileName }) {
  const formData = new FormData();
  formData.append('image', file);
  if (fileName && fileName.trim()) {
    formData.append('fileName', fileName.trim());
  }
  return apiRequest('/api/images/upload', {
    method: 'POST',
    body: formData,
  });
}

export async function deleteImage(id) {
  return apiRequest(`/api/images/${id}`, {
    method: 'DELETE',
  });
}

export function getImagePreviewUrl(image) {
  return getAssetUrl(image.url);
}

export function getImageDownloadUrl(image) {
  return getAssetUrl(image.download_url);
}
