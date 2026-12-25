import React, { useEffect, useRef, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import ContentHeader from '../../components/ContentHeader';
import AlertBanner from '../../components/AlertBanner';
import {
  createEmployee,
  fetchEmployeeById,
  updateEmployee,
} from '../../services/employeeService';

const COUNTRY_CITIES = {
  Bangladesh: ['Dhaka', 'Chittagong', 'Sylhet', 'Rajshahi'],
  Canada: ['Toronto', 'Vancouver', 'Montreal', 'Calgary'],
  China: ['Beijing', 'Shanghai', 'Shenzhen', 'Guangzhou'],
  France: ['Paris', 'Lyon', 'Marseille', 'Toulouse'],
  India: ['Hyderabad', 'Bengaluru', 'Pune', 'Chennai', 'Mumbai', 'New Delhi', 'Kolkata'],
  Japan: ['Tokyo', 'Osaka', 'Kyoto', 'Yokohama'],
  Nepal: ['Kathmandu', 'Pokhara', 'Lalitpur', 'Biratnagar'],
  'Sri Lanka': ['Colombo', 'Kandy', 'Galle', 'Jaffna'],
  UK: ['London', 'Manchester', 'Birmingham', 'Edinburgh'],
  USA: ['New York', 'San Francisco', 'Chicago', 'Austin', 'Seattle'],
};

const SKILL_OPTIONS = [
  'AWS',
  'DevOps',
  'Full Stack Developer',
  'Middleware',
  'QA-Automation',
  'WebServices',
];

const INITIAL_FORM = {
  first_name: '',
  last_name: '',
  email: '',
  mobile_number: '',
  date_of_birth: '',
  gender: 'Male',
  address: '',
  country: '',
  city: '',
  is_other_city: false,
  skills: [],
};

export default function EmployeeCreatePage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEditMode = Boolean(id);

  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [alert, setAlert] = useState({ type: '', message: '' });
  const [loading, setLoading] = useState(isEditMode);
  const [submitting, setSubmitting] = useState(false);
  const redirectTimerRef = useRef(null);

  useEffect(() => {
    return () => {
      if (redirectTimerRef.current) {
        clearTimeout(redirectTimerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    if (!isEditMode) {
      setForm(INITIAL_FORM);
      setErrors({});
      setLoading(false);
      return;
    }

    let cancelled = false;
    async function loadEmployee() {
      try {
        setLoading(true);
        const res = await fetchEmployeeById(id);
        if (cancelled) return;
        const emp = res.data;
        const citiesForCountry = COUNTRY_CITIES[emp.country] || [];
        const isOther =
          Boolean(emp.is_other_city) ||
          (Boolean(emp.city) && citiesForCountry.length > 0 && !citiesForCountry.includes(emp.city));

        setForm({
          first_name: emp.first_name || '',
          last_name: emp.last_name || '',
          email: emp.email || '',
          mobile_number: emp.mobile_number || '',
          date_of_birth: emp.date_of_birth ? String(emp.date_of_birth).slice(0, 10) : '',
          gender: emp.gender || 'Male',
          address: emp.address || '',
          country: emp.country || '',
          city: emp.city || '',
          is_other_city: isOther,
          skills: Array.isArray(emp.skills) ? emp.skills : [],
        });
      } catch (err) {
        if (!cancelled) {
          setAlert({ type: 'danger', message: err.message || 'Failed to load employee.' });
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    }
    loadEmployee();

    return () => {
      cancelled = true;
    };
  }, [id, isEditMode]);

  const availableCities = COUNTRY_CITIES[form.country] || [];

  const handleChange = (field, value) => {
    setForm((prev) => {
      const updated = { ...prev, [field]: value };
      if (field === 'country') {
        updated.city = '';
        updated.is_other_city = false;
      }
      if (field === 'is_other_city') {
        updated.city = '';
      }
      return updated;
    });
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: '' }));
    }
    if ((field === 'country' || field === 'is_other_city') && errors.city) {
      setErrors((prev) => ({ ...prev, city: '' }));
    }
  };

  const handleSkillToggle = (skill) => {
    setForm((prev) => {
      const exists = prev.skills.includes(skill);
      return {
        ...prev,
        skills: exists
          ? prev.skills.filter((s) => s !== skill)
          : [...prev.skills, skill],
      };
    });
  };

  const validateClient = () => {
    const newErrors = {};
    if (!form.first_name.trim()) {
      newErrors.first_name = 'Please enter First Name.';
    } else if (form.first_name.trim().length > 100) {
      newErrors.first_name = 'First Name must not exceed 100 characters.';
    }
    if (!form.last_name.trim()) {
      newErrors.last_name = 'Please enter Last Name.';
    } else if (form.last_name.trim().length > 100) {
      newErrors.last_name = 'Last Name must not exceed 100 characters.';
    }
    if (!form.email.trim()) {
      newErrors.email = 'Please enter Email.';
    } else if (form.email.trim().length > 150) {
      newErrors.email = 'Email must not exceed 150 characters.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      newErrors.email = 'Please enter a valid email address.';
    }
    const digitsOnly = form.mobile_number.replace(/\D/g, '');
    if (!form.mobile_number.trim()) {
      newErrors.mobile_number = 'Please enter Mobile Number.';
    } else if (
      !/^[0-9+\-\s()]{7,15}$/.test(form.mobile_number.trim()) ||
      digitsOnly.length < 7 ||
      digitsOnly.length > 15
    ) {
      newErrors.mobile_number = 'Please enter a valid mobile number (7-15 digits).';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setAlert({ type: '', message: '' });

    if (!validateClient()) {
      setAlert({ type: 'danger', message: 'Please fill in all required fields correctly.' });
      return;
    }

    try {
      setSubmitting(true);
      if (isEditMode) {
        await updateEmployee(id, form);
        setAlert({ type: 'success', message: 'Employee updated successfully.' });
        redirectTimerRef.current = setTimeout(
          () => navigate('/employee/search', { state: { message: 'Employee updated successfully.' } }),
          600
        );
      } else {
        await createEmployee(form);
        setAlert({ type: 'success', message: 'Employee created successfully.' });
        setForm(INITIAL_FORM);
        setErrors({});
      }
    } catch (err) {
      if (err.errors && Object.keys(err.errors).length > 0) {
        setErrors(err.errors);
      }
      setAlert({ type: 'danger', message: err.message || 'Failed to save employee.' });
    } finally {
      setSubmitting(false);
    }
  };

  const handleReset = () => {
    setForm(INITIAL_FORM);
    setErrors({});
    setAlert({ type: '', message: '' });
  };

  return (
    <>
      <ContentHeader
        title="Employee"
        subtitle={isEditMode ? 'Edit' : 'Create'}
        breadcrumbs={[
          { label: 'Employee', to: '/employee/search' },
          { label: isEditMode ? 'Edit' : 'Create' },
        ]}
      />
      <section className="magnus-content">
        <div className="magnus-box">
          <div className="magnus-box-header">
            <h3 className="magnus-box-title">Employee Details</h3>
          </div>

          <form onSubmit={handleSubmit} noValidate>
            <div className="magnus-box-body">
              <AlertBanner
                type={alert.type}
                message={alert.message}
                onClose={() => setAlert({ type: '', message: '' })}
              />

              {loading ? (
                <div className="text-center text-muted py-5">Loading employee details...</div>
              ) : (
                <>
                  {/* Row 1: First Name, Last Name, Email */}
                  <div className="row g-3 mb-3">
                    <div className="col-12 col-md-4">
                      <label htmlFor="emp-first-name" className="magnus-form-label">
                        First Name<span className="magnus-required">*</span>
                      </label>
                      <input
                        id="emp-first-name"
                        type="text"
                        className={`magnus-form-control ${errors.first_name ? 'is-invalid' : ''}`}
                        placeholder="First Name"
                        value={form.first_name}
                        onChange={(e) => handleChange('first_name', e.target.value)}
                      />
                      {errors.first_name && (
                        <div className="magnus-error-text">{errors.first_name}</div>
                      )}
                    </div>

                    <div className="col-12 col-md-4">
                      <label htmlFor="emp-last-name" className="magnus-form-label">
                        Last Name<span className="magnus-required">*</span>
                      </label>
                      <input
                        id="emp-last-name"
                        type="text"
                        className={`magnus-form-control ${errors.last_name ? 'is-invalid' : ''}`}
                        placeholder="Last Name"
                        value={form.last_name}
                        onChange={(e) => handleChange('last_name', e.target.value)}
                      />
                      {errors.last_name && (
                        <div className="magnus-error-text">{errors.last_name}</div>
                      )}
                    </div>

                    <div className="col-12 col-md-4">
                      <label htmlFor="emp-email" className="magnus-form-label">
                        Email<span className="magnus-required">*</span>
                      </label>
                      <input
                        id="emp-email"
                        type="email"
                        className={`magnus-form-control ${errors.email ? 'is-invalid' : ''}`}
                        placeholder="Email Id"
                        value={form.email}
                        onChange={(e) => handleChange('email', e.target.value)}
                      />
                      {errors.email && (
                        <div className="magnus-error-text">{errors.email}</div>
                      )}
                    </div>
                  </div>

                  {/* Row 2: Mobile, DOB, Gender */}
                  <div className="row g-3 mb-3">
                    <div className="col-12 col-md-4">
                      <label htmlFor="emp-mobile" className="magnus-form-label">
                        Mobile Number<span className="magnus-required">*</span>
                      </label>
                      <input
                        id="emp-mobile"
                        type="tel"
                        className={`magnus-form-control ${errors.mobile_number ? 'is-invalid' : ''}`}
                        placeholder="Mobile No"
                        value={form.mobile_number}
                        onChange={(e) => handleChange('mobile_number', e.target.value)}
                      />
                      {errors.mobile_number && (
                        <div className="magnus-error-text">{errors.mobile_number}</div>
                      )}
                    </div>

                    <div className="col-12 col-md-4">
                      <label htmlFor="emp-dob" className="magnus-form-label">
                        Date of Birth
                      </label>
                      <input
                        id="emp-dob"
                        type="date"
                        className="magnus-form-control"
                        value={form.date_of_birth}
                        onChange={(e) => handleChange('date_of_birth', e.target.value)}
                      />
                    </div>

                    <div className="col-12 col-md-4">
                      <span className="magnus-form-label d-block">Gender</span>
                      <div className="d-flex align-items-center gap-4" style={{ height: '36px' }}>
                        {['Male', 'Female'].map((g) => (
                          <label key={g} className="d-inline-flex align-items-center gap-2 mb-0" style={{ cursor: 'pointer' }}>
                            <input
                              type="radio"
                              name="gender"
                              value={g}
                              checked={form.gender === g}
                              onChange={(e) => handleChange('gender', e.target.value)}
                            />
                            <span>{g}</span>
                          </label>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Row 3: Address */}
                  <div className="row g-3 mb-3">
                    <div className="col-12">
                      <label htmlFor="emp-address" className="magnus-form-label">
                        Address
                      </label>
                      <textarea
                        id="emp-address"
                        rows="3"
                        className="magnus-form-control"
                        placeholder="Address"
                        value={form.address}
                        onChange={(e) => handleChange('address', e.target.value)}
                      />
                    </div>
                  </div>

                  {/* Row 4: Country, City, Other City */}
                  <div className="row g-3 mb-4 align-items-end">
                    <div className="col-12 col-md-4">
                      <label htmlFor="emp-country" className="magnus-form-label">
                        Country
                      </label>
                      <select
                        id="emp-country"
                        className="magnus-form-control"
                        value={form.country}
                        onChange={(e) => handleChange('country', e.target.value)}
                      >
                        <option value="">--Select Country--</option>
                        {Object.keys(COUNTRY_CITIES).map((country) => (
                          <option key={country} value={country}>
                            {country}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="col-12 col-md-4">
                      {!form.is_other_city ? (
                        <>
                          <label htmlFor="emp-city" className="magnus-form-label">
                            City
                          </label>
                          <select
                            id="emp-city"
                            className="magnus-form-control"
                            value={form.city}
                            onChange={(e) => handleChange('city', e.target.value)}
                            disabled={!form.country}
                          >
                            <option value="">--Select City--</option>
                            {availableCities.map((city) => (
                              <option key={city} value={city}>
                                {city}
                              </option>
                            ))}
                          </select>
                        </>
                      ) : (
                        <>
                          <label htmlFor="emp-other-city" className="magnus-form-label">
                            City Name
                          </label>
                          <input
                            id="emp-other-city"
                            type="text"
                            className="magnus-form-control"
                            placeholder="Enter City Name"
                            value={form.city}
                            onChange={(e) => handleChange('city', e.target.value)}
                          />
                        </>
                      )}
                    </div>

                    <div className="col-12 col-md-4">
                      <div className="d-flex align-items-center" style={{ height: '36px' }}>
                        <label
                          className="d-inline-flex align-items-center gap-2 mb-0"
                          style={{ cursor: 'pointer', fontWeight: 500 }}
                        >
                          <input
                            type="checkbox"
                            checked={form.is_other_city}
                            onChange={(e) => handleChange('is_other_city', e.target.checked)}
                          />
                          <span>Other City</span>
                        </label>
                      </div>
                    </div>
                  </div>

                  {/* Row 5: Skills */}
                  <div>
                    <h5
                      className="mb-3 pb-2 border-bottom"
                      style={{ fontSize: '16px', fontWeight: 500, color: '#333' }}
                    >
                      Skills
                    </h5>
                    <div className="row g-2">
                      {SKILL_OPTIONS.map((skill) => (
                        <div key={skill} className="col-12 col-sm-6 col-md-4">
                          <label
                            className="d-inline-flex align-items-center gap-2 mb-1"
                            style={{ cursor: 'pointer', fontWeight: 400 }}
                          >
                            <input
                              type="checkbox"
                              checked={form.skills.includes(skill)}
                              onChange={() => handleSkillToggle(skill)}
                            />
                            <span>{skill}</span>
                          </label>
                        </div>
                      ))}
                    </div>
                  </div>
                </>
              )}
            </div>

            <div className="magnus-box-footer d-flex justify-content-end gap-2">
              <button
                type="submit"
                className="btn-magnus btn-magnus-success px-4"
                disabled={submitting || loading}
              >
                {submitting ? 'Saving...' : 'Save'}
              </button>
              {isEditMode ? (
                <button
                  type="button"
                  className="btn-magnus btn-magnus-danger px-4"
                  onClick={() => navigate('/employee/search')}
                >
                  Cancel
                </button>
              ) : (
                <button
                  type="button"
                  className="btn-magnus btn-magnus-danger px-4"
                  onClick={handleReset}
                >
                  Reset
                </button>
              )}
            </div>
          </form>
        </div>
      </section>
    </>
  );
}
