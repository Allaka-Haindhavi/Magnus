const employeeModel = require('../models/employeeModel');

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MOBILE_REGEX = /^[0-9+\-\s()]{7,15}$/;

function isValidDateString(value) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const [year, month, day] = value.split('-').map(Number);
  const parsed = new Date(Date.UTC(year, month - 1, day));
  return (
    parsed.getUTCFullYear() === year &&
    parsed.getUTCMonth() === month - 1 &&
    parsed.getUTCDate() === day
  );
}

function normalizeSkills(skills) {
  if (Array.isArray(skills)) {
    return [...new Set(skills.map((s) => String(s).trim()).filter(Boolean))];
  }
  if (typeof skills === 'string' && skills.trim()) {
    return [...new Set(skills.split(',').map((s) => s.trim()).filter(Boolean))];
  }
  return [];
}

function validateEmployeePayload(body) {
  const errors = {};
  const first_name = String(body.first_name || '').trim();
  const last_name = String(body.last_name || '').trim();
  const email = String(body.email || '').trim().toLowerCase();
  const mobile_number = String(body.mobile_number || '').trim();
  const date_of_birth = body.date_of_birth ? String(body.date_of_birth).trim() : '';
  const gender = ['Male', 'Female', 'Other'].includes(body.gender) ? body.gender : 'Male';
  const address = String(body.address || '').trim();
  const country = String(body.country || '').trim();
  const city = String(body.city || '').trim();
  const is_other_city = Boolean(body.is_other_city);
  const skills = normalizeSkills(body.skills);

  if (!first_name) {
    errors.first_name = 'First Name is required.';
  } else if (first_name.length > 100) {
    errors.first_name = 'First Name must not exceed 100 characters.';
  }

  if (!last_name) {
    errors.last_name = 'Last Name is required.';
  } else if (last_name.length > 100) {
    errors.last_name = 'Last Name must not exceed 100 characters.';
  }

  if (!email) {
    errors.email = 'Email is required.';
  } else if (email.length > 150) {
    errors.email = 'Email must not exceed 150 characters.';
  } else if (!EMAIL_REGEX.test(email)) {
    errors.email = 'Please enter a valid email address.';
  }

  const digitsOnly = mobile_number.replace(/\D/g, '');
  if (!mobile_number) {
    errors.mobile_number = 'Mobile Number is required.';
  } else if (!MOBILE_REGEX.test(mobile_number) || digitsOnly.length < 7 || digitsOnly.length > 15) {
    errors.mobile_number = 'Please enter a valid mobile number (7 to 15 digits).';
  }

  if (date_of_birth && !isValidDateString(date_of_birth)) {
    errors.date_of_birth = 'Please provide a valid calendar date (YYYY-MM-DD).';
  }

  if (country.length > 100) {
    errors.country = 'Country must not exceed 100 characters.';
  }

  if (city.length > 100) {
    errors.city = 'City must not exceed 100 characters.';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
    data: {
      first_name,
      last_name,
      email,
      mobile_number,
      date_of_birth: date_of_birth || null,
      gender,
      address,
      country,
      city,
      is_other_city,
      skills,
    },
  };
}

async function listEmployees(req, res, next) {
  try {
    const { name = '', mobile = '', sortBy = 'id', sortOrder = 'desc' } = req.query;
    const employees = await employeeModel.findAll({ name, mobile, sortBy, sortOrder });
    res.json({ success: true, data: employees, total: employees.length });
  } catch (err) {
    next(err);
  }
}

async function getEmployee(req, res, next) {
  try {
    const id = Number(req.params.id);
    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({ success: false, message: 'Invalid employee ID.' });
    }
    const employee = await employeeModel.findById(id);
    if (!employee) {
      return res.status(404).json({ success: false, message: 'Employee not found.' });
    }
    res.json({ success: true, data: employee });
  } catch (err) {
    next(err);
  }
}

async function createEmployee(req, res, next) {
  try {
    const { isValid, errors, data } = validateEmployeePayload(req.body);
    if (!isValid) {
      return res.status(400).json({
        success: false,
        message: 'Please correct the highlighted validation errors.',
        errors,
      });
    }

    const existing = await employeeModel.findByEmail(data.email);
    if (existing) {
      return res.status(409).json({
        success: false,
        message: 'An employee with this email address already exists.',
        errors: { email: 'Email address is already in use.' },
      });
    }

    const employee = await employeeModel.create(data);
    res.status(201).json({
      success: true,
      message: 'Employee created successfully.',
      data: employee,
    });
  } catch (err) {
    next(err);
  }
}

async function updateEmployee(req, res, next) {
  try {
    const id = Number(req.params.id);
    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({ success: false, message: 'Invalid employee ID.' });
    }

    const existingEmployee = await employeeModel.findById(id);
    if (!existingEmployee) {
      return res.status(404).json({ success: false, message: 'Employee not found.' });
    }

    const { isValid, errors, data } = validateEmployeePayload(req.body);
    if (!isValid) {
      return res.status(400).json({
        success: false,
        message: 'Please correct the highlighted validation errors.',
        errors,
      });
    }

    const emailConflict = await employeeModel.findByEmail(data.email, id);
    if (emailConflict) {
      return res.status(409).json({
        success: false,
        message: 'Another employee already uses this email address.',
        errors: { email: 'Email address is already in use.' },
      });
    }

    const updated = await employeeModel.update(id, data);
    res.json({
      success: true,
      message: 'Employee updated successfully.',
      data: updated,
    });
  } catch (err) {
    next(err);
  }
}

async function deleteEmployee(req, res, next) {
  try {
    const id = Number(req.params.id);
    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({ success: false, message: 'Invalid employee ID.' });
    }

    const deleted = await employeeModel.remove(id);
    if (!deleted) {
      return res.status(404).json({ success: false, message: 'Employee not found.' });
    }

    res.json({ success: true, message: 'Employee deleted successfully.' });
  } catch (err) {
    next(err);
  }
}

module.exports = {
  listEmployees,
  getEmployee,
  createEmployee,
  updateEmployee,
  deleteEmployee,
};
