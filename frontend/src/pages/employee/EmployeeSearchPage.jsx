import React, { useCallback, useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import {
  ArrowDown,
  ArrowUp,
  ArrowUpDown,
  Eye,
  Pencil,
  Plus,
  Search,
  Trash2,
  X,
} from 'lucide-react';
import ContentHeader from '../../components/ContentHeader';
import AlertBanner from '../../components/AlertBanner';
import ConfirmModal from '../../components/ConfirmModal';
import { deleteEmployee, fetchEmployees } from '../../services/employeeService';

const PAGE_SIZE = 10;

export default function EmployeeSearchPage() {
  const navigate = useNavigate();
  const location = useLocation();

  const [nameFilter, setNameFilter] = useState('');
  const [mobileFilter, setMobileFilter] = useState('');
  const [appliedFilters, setAppliedFilters] = useState({ name: '', mobile: '' });
  const [sortBy, setSortBy] = useState('id');
  const [sortOrder, setSortOrder] = useState('desc');
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(true);
  const [alert, setAlert] = useState({
    type: location.state?.message ? 'success' : '',
    message: location.state?.message || '',
  });
  const [page, setPage] = useState(1);
  const [viewEmployee, setViewEmployee] = useState(null);
  const [employeeToDelete, setEmployeeToDelete] = useState(null);

  const loadEmployees = useCallback(async () => {
    try {
      setLoading(true);
      const res = await fetchEmployees({
        name: appliedFilters.name,
        mobile: appliedFilters.mobile,
        sortBy,
        sortOrder,
      });
      setEmployees(res.data || []);
    } catch (err) {
      setAlert({ type: 'danger', message: err.message || 'Failed to load employees.' });
    } finally {
      setLoading(false);
    }
  }, [appliedFilters, sortBy, sortOrder]);

  useEffect(() => {
    if (location.state?.message) {
      window.history.replaceState({}, document.title);
    }
  }, [location.state]);

  useEffect(() => {
    loadEmployees();
  }, [loadEmployees]);

  const handleSearch = (e) => {
    e.preventDefault();
    setPage(1);
    setAppliedFilters({ name: nameFilter, mobile: mobileFilter });
  };

  const handleClear = () => {
    setNameFilter('');
    setMobileFilter('');
    setPage(1);
    setAppliedFilters({ name: '', mobile: '' });
    setAlert({ type: '', message: '' });
  };

  const handleSort = (column) => {
    if (sortBy === column) {
      setSortOrder((prev) => (prev === 'asc' ? 'desc' : 'asc'));
    } else {
      setSortBy(column);
      setSortOrder('asc');
    }
    setPage(1);
  };

  const renderSortIcon = (column) => {
    if (sortBy !== column) {
      return <ArrowUpDown size={13} className="ms-1 opacity-50" />;
    }
    return sortOrder === 'asc' ? (
      <ArrowUp size={13} className="ms-1 text-primary" />
    ) : (
      <ArrowDown size={13} className="ms-1 text-primary" />
    );
  };

  const handleConfirmDelete = async () => {
    if (!employeeToDelete) return;
    const target = employeeToDelete;
    setEmployeeToDelete(null);

    try {
      const res = await deleteEmployee(target.id);
      setAlert({ type: 'success', message: res.message || 'Employee deleted successfully.' });
      await loadEmployees();
      setPage((prev) => {
        const nextTotal = Math.max(1, Math.ceil((employees.length - 1) / PAGE_SIZE));
        return Math.min(prev, nextTotal);
      });
    } catch (err) {
      setAlert({ type: 'danger', message: err.message || 'Failed to delete employee.' });
    }
  };

  const totalPages = Math.max(1, Math.ceil(employees.length / PAGE_SIZE));
  const currentPage = Math.min(page, totalPages);
  const paginatedEmployees = employees.slice(
    (currentPage - 1) * PAGE_SIZE,
    currentPage * PAGE_SIZE
  );

  return (
    <>
      <ContentHeader
        title="Employee"
        subtitle="Search"
        breadcrumbs={[{ label: 'Employee' }, { label: 'Search' }]}
      />
      <section className="magnus-content">
        <div className="magnus-box">
          <div className="magnus-box-header">
            <h3 className="magnus-box-title">Search Employee</h3>
            <Link to="/employee/create" className="btn-magnus btn-magnus-primary btn-magnus-sm">
              <Plus size={14} />
              <span>Add Employee</span>
            </Link>
          </div>

          <div className="magnus-box-body">
            <AlertBanner
              type={alert.type}
              message={alert.message}
              onClose={() => setAlert({ type: '', message: '' })}
            />

            {/* Search Filter Form */}
            <form onSubmit={handleSearch} className="mb-4 pb-3 border-bottom">
              <div className="row g-3 align-items-end">
                <div className="col-12 col-md-4">
                  <label htmlFor="search-name" className="magnus-form-label">
                    Name
                  </label>
                  <input
                    id="search-name"
                    type="text"
                    className="magnus-form-control"
                    placeholder="Employee Name"
                    value={nameFilter}
                    onChange={(e) => setNameFilter(e.target.value)}
                  />
                </div>
                <div className="col-12 col-md-4">
                  <label htmlFor="search-mobile" className="magnus-form-label">
                    Mobile No
                  </label>
                  <input
                    id="search-mobile"
                    type="text"
                    className="magnus-form-control"
                    placeholder="Mobile Number"
                    value={mobileFilter}
                    onChange={(e) => setMobileFilter(e.target.value)}
                  />
                </div>
                <div className="col-12 col-md-4 d-flex gap-2">
                  <button type="submit" className="btn-magnus btn-magnus-success">
                    <Search size={15} />
                    <span>Search</span>
                  </button>
                  <button
                    type="button"
                    className="btn-magnus btn-magnus-danger"
                    onClick={handleClear}
                  >
                    Clear
                  </button>
                </div>
              </div>
            </form>

            {/* Results Table */}
            <div className="table-responsive">
              <table className="magnus-table">
                <thead>
                  <tr>
                    <th className="sortable" onClick={() => handleSort('first_name')}>
                      First Name {renderSortIcon('first_name')}
                    </th>
                    <th className="sortable" onClick={() => handleSort('last_name')}>
                      Last Name {renderSortIcon('last_name')}
                    </th>
                    <th className="sortable" onClick={() => handleSort('mobile_number')}>
                      Mobile No {renderSortIcon('mobile_number')}
                    </th>
                    <th className="sortable" onClick={() => handleSort('email')}>
                      Email Id {renderSortIcon('email')}
                    </th>
                    <th className="sortable" onClick={() => handleSort('gender')}>
                      Gender {renderSortIcon('gender')}
                    </th>
                    <th className="sortable" onClick={() => handleSort('date_of_birth')}>
                      Birth Date {renderSortIcon('date_of_birth')}
                    </th>
                    <th className="sortable" onClick={() => handleSort('country')}>
                      Country {renderSortIcon('country')}
                    </th>
                    <th className="sortable" onClick={() => handleSort('city')}>
                      City {renderSortIcon('city')}
                    </th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {loading ? (
                    <tr>
                      <td colSpan="9" className="text-center text-muted py-4">
                        Loading employee records...
                      </td>
                    </tr>
                  ) : paginatedEmployees.length === 0 ? (
                    <tr>
                      <td colSpan="9" className="text-center text-muted py-4">
                        No matching employee records found.
                      </td>
                    </tr>
                  ) : (
                    paginatedEmployees.map((emp) => (
                      <tr key={emp.id}>
                        <td>{emp.first_name}</td>
                        <td>{emp.last_name}</td>
                        <td>{emp.mobile_number}</td>
                        <td>{emp.email}</td>
                        <td>{emp.gender}</td>
                        <td>{emp.date_of_birth ? String(emp.date_of_birth).slice(0, 10) : '-'}</td>
                        <td>{emp.country || '-'}</td>
                        <td>{emp.city || '-'}</td>
                        <td style={{ whiteSpace: 'nowrap' }}>
                          <div className="d-inline-flex gap-1">
                            <button
                              type="button"
                              className="btn-magnus btn-magnus-info btn-magnus-sm"
                              title="View"
                              aria-label={`View ${emp.first_name} ${emp.last_name}`}
                              onClick={() => setViewEmployee(emp)}
                            >
                              <Eye size={13} />
                            </button>
                            <button
                              type="button"
                              className="btn-magnus btn-magnus-success btn-magnus-sm"
                              title="Edit"
                              aria-label={`Edit ${emp.first_name} ${emp.last_name}`}
                              onClick={() => navigate(`/employee/edit/${emp.id}`)}
                            >
                              <Pencil size={13} />
                            </button>
                            <button
                              type="button"
                              className="btn-magnus btn-magnus-danger btn-magnus-sm"
                              title="Delete"
                              aria-label={`Delete ${emp.first_name} ${emp.last_name}`}
                              onClick={() => setEmployeeToDelete(emp)}
                            >
                              <Trash2 size={13} />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>

            {/* Pagination Footer */}
            <div className="d-flex flex-wrap justify-content-between align-items-center mt-3 gap-2">
              <span className="text-muted" style={{ fontSize: '13px' }}>
                Showing{' '}
                {employees.length === 0 ? 0 : (currentPage - 1) * PAGE_SIZE + 1} to{' '}
                {Math.min(currentPage * PAGE_SIZE, employees.length)} of {employees.length}{' '}
                {employees.length === 1 ? 'entry' : 'entries'}
              </span>

              {totalPages > 1 && (
                <div className="d-flex gap-1">
                  <button
                    type="button"
                    className="btn-magnus btn-magnus-default btn-magnus-sm"
                    disabled={currentPage === 1}
                    onClick={() => setPage((p) => Math.max(1, p - 1))}
                  >
                    Previous
                  </button>
                  {Array.from({ length: totalPages }, (_, idx) => idx + 1).map((pageNum) => (
                    <button
                      key={pageNum}
                      type="button"
                      className={`btn-magnus btn-magnus-sm ${
                        pageNum === currentPage ? 'btn-magnus-primary' : 'btn-magnus-default'
                      }`}
                      onClick={() => setPage(pageNum)}
                    >
                      {pageNum}
                    </button>
                  ))}
                  <button
                    type="button"
                    className="btn-magnus btn-magnus-default btn-magnus-sm"
                    disabled={currentPage === totalPages}
                    onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                  >
                    Next
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* View Employee Details Modal */}
      {viewEmployee && (
        <div
          className="modal show d-block"
          tabIndex="-1"
          role="dialog"
          style={{ backgroundColor: 'rgba(0,0,0,0.48)', zIndex: 1080 }}
          onClick={() => setViewEmployee(null)}
        >
          <div
            className="modal-dialog modal-dialog-centered modal-lg"
            role="document"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="modal-content" style={{ borderRadius: '3px', border: 'none' }}>
              <div
                className="modal-header text-white py-2 px-3"
                style={{ backgroundColor: '#3c8dbc' }}
              >
                <h5 className="modal-title fs-6 mb-0">
                  Employee Details — {viewEmployee.first_name} {viewEmployee.last_name}
                </h5>
                <button
                  type="button"
                  aria-label="Close"
                  onClick={() => setViewEmployee(null)}
                  style={{
                    background: 'transparent',
                    border: 'none',
                    color: '#fff',
                    cursor: 'pointer',
                    display: 'inline-flex',
                  }}
                >
                  <X size={18} />
                </button>
              </div>
              <div className="modal-body p-3">
                <div className="row g-3">
                  <div className="col-sm-6">
                    <strong>First Name:</strong> {viewEmployee.first_name}
                  </div>
                  <div className="col-sm-6">
                    <strong>Last Name:</strong> {viewEmployee.last_name}
                  </div>
                  <div className="col-sm-6">
                    <strong>Email:</strong> {viewEmployee.email}
                  </div>
                  <div className="col-sm-6">
                    <strong>Mobile Number:</strong> {viewEmployee.mobile_number}
                  </div>
                  <div className="col-sm-6">
                    <strong>Date of Birth:</strong>{' '}
                    {viewEmployee.date_of_birth
                      ? String(viewEmployee.date_of_birth).slice(0, 10)
                      : 'N/A'}
                  </div>
                  <div className="col-sm-6">
                    <strong>Gender:</strong> {viewEmployee.gender}
                  </div>
                  <div className="col-sm-6">
                    <strong>Country:</strong> {viewEmployee.country || 'N/A'}
                  </div>
                  <div className="col-sm-6">
                    <strong>City:</strong> {viewEmployee.city || 'N/A'}
                    {viewEmployee.is_other_city ? ' (Other City)' : ''}
                  </div>
                  <div className="col-12">
                    <strong>Address:</strong> {viewEmployee.address || 'N/A'}
                  </div>
                  <div className="col-12">
                    <strong>Skills:</strong>{' '}
                    {viewEmployee.skills && viewEmployee.skills.length > 0 ? (
                      <span className="d-inline-flex flex-wrap gap-1 ms-1">
                        {viewEmployee.skills.map((skill) => (
                          <span key={skill} className="magnus-label label-primary">
                            {skill}
                          </span>
                        ))}
                      </span>
                    ) : (
                      'None'
                    )}
                  </div>
                </div>
              </div>
              <div className="modal-footer py-2 px-3">
                <button
                  type="button"
                  className="btn-magnus btn-magnus-success"
                  onClick={() => {
                    const targetId = viewEmployee.id;
                    setViewEmployee(null);
                    navigate(`/employee/edit/${targetId}`);
                  }}
                >
                  Edit Employee
                </button>
                <button
                  type="button"
                  className="btn-magnus btn-magnus-default"
                  onClick={() => setViewEmployee(null)}
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      <ConfirmModal
        isOpen={Boolean(employeeToDelete)}
        title="Delete Employee"
        message={
          employeeToDelete
            ? `Are you sure you want to delete "${employeeToDelete.first_name} ${employeeToDelete.last_name}"?`
            : ''
        }
        confirmText="Delete"
        cancelText="Cancel"
        confirmVariant="danger"
        onConfirm={handleConfirmDelete}
        onCancel={() => setEmployeeToDelete(null)}
      />
    </>
  );
}
