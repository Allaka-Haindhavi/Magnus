import { apiRequest } from './api';

export async function fetchEmployees({ name = '', mobile = '', sortBy = 'id', sortOrder = 'desc' } = {}) {
  const params = new URLSearchParams();
  if (name.trim()) params.set('name', name.trim());
  if (mobile.trim()) params.set('mobile', mobile.trim());
  if (sortBy) params.set('sortBy', sortBy);
  if (sortOrder) params.set('sortOrder', sortOrder);

  const query = params.toString() ? `?${params.toString()}` : '';
  return apiRequest(`/api/employees${query}`);
}

export async function fetchEmployeeById(id) {
  return apiRequest(`/api/employees/${id}`);
}

export async function createEmployee(data) {
  return apiRequest('/api/employees', {
    method: 'POST',
    body: JSON.stringify(data),
  });
}

export async function updateEmployee(id, data) {
  return apiRequest(`/api/employees/${id}`, {
    method: 'PUT',
    body: JSON.stringify(data),
  });
}

export async function deleteEmployee(id) {
  return apiRequest(`/api/employees/${id}`, {
    method: 'DELETE',
  });
}
