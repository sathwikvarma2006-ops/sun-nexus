import React, { useState, useEffect, useMemo } from 'react';
import axios from 'axios';
import { plans } from '../Internship/Internship';
import { toast } from 'react-toastify';

const AdminDashboard = () => {
  const [userCount, setUserCount] = useState(0);
  const [forms, setForms] = useState([]); // For project forms
  const [internshipForms, setInternshipForms] = useState([]); // For internship forms
  const [internships, setInternships] = useState([]); // This seems to be for managing internship plans, not applications
  
  const [loading, setLoading] = useState(true);
  const [internshipsLoading, setInternshipsLoading] = useState(true);
  const [error, setError] = useState(null);
  
  // Enhanced filter states
  const [projectStatusFilter, setProjectStatusFilter] = useState('all');
  const [internshipStatusFilter, setInternshipStatusFilter] = useState('all');
  const [projectSearchTerm, setProjectSearchTerm] = useState('');
  const [internshipSearchTerm, setInternshipSearchTerm] = useState('');
  const [projectDateFilter, setProjectDateFilter] = useState({ start: '', end: '' });
  const [internshipDateFilter, setInternshipDateFilter] = useState({ start: '', end: '' });

  const [planDetails, setPlanDetails] = useState({});

  useEffect(() => {
    const fetchExistingInternshipDetails = async () => {
      try {
        const token = localStorage.getItem('token');
        const config = {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        };
        const res = await axios.get('http://localhost:5000/api/internships', config);
        const fetchedDetails = {};
        res.data.forEach(internship => {
          fetchedDetails[internship.name] = {
            finalDate: internship.finalDate ? new Date(internship.finalDate).toISOString().split('T')[0] : '', // Format for input type="date"
            slots: internship.slots || '',
          };
        });
        setPlanDetails(fetchedDetails);
      } catch (err) {
        console.error('Failed to fetch existing internship details', err);
      }
    };
    fetchExistingInternshipDetails();
  }, []);

  useEffect(() => {
    const token = localStorage.getItem('token');
    const config = {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    };

    const fetchData = async () => {
      try {
        setLoading(true);
        const [userCountRes, formsRes, internshipFormsRes] = await Promise.all([
          axios.get('http://localhost:5000/api/forms/admin/user-count', config),
          axios.get('http://localhost:5000/api/forms/admin/all', config),
          axios.get('http://localhost:5000/api/forms/admin/internship-forms', config),
        ]);
        setUserCount(userCountRes.data.count);
        setForms(formsRes.data.filter(form => form.formType === 'Project'));
        setInternshipForms(internshipFormsRes.data);
        setError(null);
      } catch (err) {
        setError(err.response?.data?.message || err.message);
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    const fetchInternships = async () => {
      try {
        setInternshipsLoading(true);
        const internshipsRes = await axios.get('http://localhost:5000/api/internships', config);
        setInternships(internshipsRes.data);
      } catch (err) {
        setError(err.response?.data?.message || err.message);
        console.error(err);
      } finally {
        setInternshipsLoading(false);
      }
    };

    fetchData();
    fetchInternships();
  }, []);

  const handleStatusChange = async (formId, newStatus) => {
    try {
      const res = await axios.put(
        `http://localhost:5000/api/forms/admin/status/${formId}`,
        { status: newStatus },
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem('token')}`,
          },
        }
      );
      setForms(forms.map((form) => (form._id === formId ? res.data : form)));
      toast.success('Project status updated!');
    } catch (err) {
      console.error('Failed to update status', err);
      toast.error('Failed to update project status');
    }
  };

  const handleInternshipStatusChange = async (formId, newStatus) => {
    try {
      const res = await axios.put(
        `http://localhost:5000/api/forms/admin/internship-status/${formId}`,
        { internshipStatus: newStatus },
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem('token')}`,
          },
        }
      );
      setInternshipForms(internshipForms.map((form) => (form._id === formId ? res.data : form)));
      toast.success('Internship status updated!');
    } catch (err) {
      console.error('Failed to update internship status', err);
      toast.error('Failed to update internship status');
    }
  };

  const handleUpdateInternship = async (id, updatedInternship) => {
    try {
      const res = await axios.put(`http://localhost:5000/api/internships/${id}`, updatedInternship, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem('token')}`,
        },
      });
      setInternships(internships.map((i) => (i._id === id ? res.data : i)));
    } catch (err) {
      console.error('Failed to update internship', err);
    }
  };

  const handleDeleteInternship = async (id) => {
    try {
      await axios.delete(`http://localhost:5000/api/internships/${id}`, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem('token')}`,
        },
      });
      setInternships(internships.filter((i) => i._id !== id));
    } catch (err) {
      console.error('Failed to delete internship', err);
    }
  };

  const handleUpdateInternshipDetails = async (name, price, finalDate, slots) => {
    try {
      const token = localStorage.getItem('token');
      const config = {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      };

      // Find the internship by name
      const existingInternship = internships.find(i => i.name === name);

      if (existingInternship) {
        // Update existing internship
        const res = await axios.put(
          `http://localhost:5000/api/internships/${existingInternship._id}`,
          { name, price, finalDate, slots },
          config
        );
        setInternships(internships.map((i) => (i._id === existingInternship._id ? res.data : i)));
        toast.success(`Internship "${name}" updated successfully!`);
      } else {
        // Create new internship if it doesn't exist (though ideally all plans should exist)
        const res = await axios.post(
          'http://localhost:5000/api/internships',
          { name, price, finalDate, slots },
          config
        );
        setInternships([...internships, res.data]);
        toast.success(`Internship "${name}" created successfully!`);
      }
    } catch (err) {
      console.error('Failed to update/create internship', err);
      toast.error(`Failed to update/create internship "${name}".`);
    }
  };

  const handleInternshipChange = (internshipId, field, value) => {
    const updatedInternships = internships.map((internship) => {
      if (internship._id === internshipId) {
        return {
          ...internship,
          [field]: value,
        };
      }
      return internship;
    });
    setInternships(updatedInternships);
  };

  // Enhanced filtering logic
  const filteredProjects = useMemo(() => {
    let filtered = forms.filter((form) => form.formType === 'Project');

    // Filter by status
    if (projectStatusFilter !== 'all') {
      filtered = filtered.filter((form) => form.status === projectStatusFilter);
    }

    // Filter by search term
    if (projectSearchTerm) {
      const searchLower = projectSearchTerm.toLowerCase();
      filtered = filtered.filter((form) => {
        const projectTitle = form.projectTitle?.toLowerCase() || '';
        const userName = form.user?.name?.toLowerCase() || '';
        const userEmail = form.user?.email?.toLowerCase() || '';
        const status = form.status?.toLowerCase() || '';
        const description = form.description?.toLowerCase() || '';
        
        return (
          projectTitle.includes(searchLower) ||
          userName.includes(searchLower) ||
          userEmail.includes(searchLower) ||
          status.includes(searchLower) ||
          description.includes(searchLower)
        );
      });
    }

    // Filter by date range
    if (projectDateFilter.start || projectDateFilter.end) {
      filtered = filtered.filter((form) => {
        const formDate = new Date(form.createdAt);
        const startDate = projectDateFilter.start ? new Date(projectDateFilter.start) : null;
        const endDate = projectDateFilter.end ? new Date(projectDateFilter.end) : null;

        if (startDate && endDate) {
          return formDate >= startDate && formDate <= endDate;
        } else if (startDate) {
          return formDate >= startDate;
        } else if (endDate) {
          return formDate <= endDate;
        }
        return true;
      });
    }

    return filtered;
  }, [forms, projectStatusFilter, projectSearchTerm, projectDateFilter]);

  const filteredInternships = useMemo(() => {
    let filtered = internshipForms.filter((form) => form.formType === 'Internship');

    // Filter by status
    if (internshipStatusFilter !== 'all') {
      filtered = filtered.filter((form) => form.internshipStatus === internshipStatusFilter);
    }

    // Filter by search term
    if (internshipSearchTerm) {
      const searchLower = internshipSearchTerm.toLowerCase();
      filtered = filtered.filter((form) => {
        const internshipName = form.internship?.name?.toLowerCase() || form.selectedPlan?.toLowerCase() || '';
        const studentName = form.primaryStudent?.name?.toLowerCase() || '';
        const studentEmail = form.primaryStudent?.email?.toLowerCase() || '';
        const status = form.internshipStatus?.toLowerCase() || '';
        
        return (
          internshipName.includes(searchLower) ||
          studentName.includes(searchLower) ||
          studentEmail.includes(searchLower) ||
          status.includes(searchLower)
        );
      });
    }

    // Filter by date range
    if (internshipDateFilter.start || internshipDateFilter.end) {
      filtered = filtered.filter((form) => {
        const formDate = new Date(form.createdAt);
        const startDate = internshipDateFilter.start ? new Date(internshipDateFilter.start) : null;
        const endDate = internshipDateFilter.end ? new Date(internshipDateFilter.end) : null;

        if (startDate && endDate) {
          return formDate >= startDate && formDate <= endDate;
        } else if (startDate) {
          return formDate >= startDate;
        } else if (endDate) {
          return formDate <= endDate;
        }
        return true;
      });
    }

    return filtered;
  }, [internshipForms, internshipStatusFilter, internshipSearchTerm, internshipDateFilter]);

  // Clear filters functions
  const clearProjectFilters = () => {
    setProjectSearchTerm('');
    setProjectStatusFilter('all');
    setProjectDateFilter({ start: '', end: '' });
  };

  const clearInternshipFilters = () => {
    setInternshipSearchTerm('');
    setInternshipStatusFilter('all');
    setInternshipDateFilter({ start: '', end: '' });
  };

  if (loading) return <div className="text-center p-8">Loading...</div>;
  if (error) return <div className="text-center p-8 text-red-500">Error: {error}</div>;

  return (
    <div className="min-h-screen bg-gray-100 p-4 sm:p-6 lg:p-8">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-800 mb-6">Admin Dashboard</h1>

        {/* Stats Card */}
        <div className="bg-white shadow-lg rounded-lg p-6 mb-6">
          <h2 className="text-xl font-semibold text-gray-700">Total Registered Users</h2>
          <p className="text-4xl font-bold text-blue-600">{userCount}</p>
        </div>

        {/* Manage Internships (Plans) */}
        <div className="bg-white shadow-lg rounded-lg p-6 mb-6">
          <h2 className="text-xl font-semibold text-gray-700 mb-4">Manage Internship Plans</h2>
          <div>
            <h3 className="text-lg font-bold mb-2">Manage Internship Plans</h3>
            <div className="space-y-4">
              {plans.map((plan) => (
                <div key={plan.name} className="border p-4 rounded-md">
                  <h4 className="text-md font-bold">{plan.name}</h4>
                  <p>Price: ₹{plan.price}</p>
                  <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor={`finalDate-${plan.name}`} className="block text-sm font-medium text-gray-700">Final Registration Date:</label>
                      <input
                        type="date"
                        id={`finalDate-${plan.name}`}
                        value={planDetails[plan.name]?.finalDate || ''}
                        onChange={(e) => setPlanDetails({
                          ...planDetails,
                          [plan.name]: { ...planDetails[plan.name], finalDate: e.target.value }
                        })}
                        className="border p-2 rounded-md w-full"
                      />
                    </div>
                    <div>
                      <label htmlFor={`slots-${plan.name}`} className="block text-sm font-medium text-gray-700">Max Slots:</label>
                      <input
                        type="number"
                        id={`slots-${plan.name}`}
                        placeholder="Max Slots"
                        value={planDetails[plan.name]?.slots || ''}
                        onChange={(e) => setPlanDetails({
                          ...planDetails,
                          [plan.name]: { ...planDetails[plan.name], slots: e.target.value }
                        })}
                        className="border p-2 rounded-md w-full"
                      />
                    </div>
                  </div>
                  <div className="mt-4 flex gap-2">
                    <button
                      onClick={() => handleUpdateInternshipDetails(plan.name, plan.price, planDetails[plan.name]?.finalDate, planDetails[plan.name]?.slots)}
                      className="bg-blue-500 text-white p-2 rounded-md"
                    >
                      Update
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Enhanced Internship Applications Table */}
        <div className="bg-white shadow-lg rounded-lg p-6 mb-6">
          <div className="mb-4">
            <h2 className="text-xl font-semibold text-gray-700 mb-4">Internship Applications</h2>
            
            {/* Enhanced Filter Controls */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Search</label>
                <input
                  type="text"
                  placeholder="Search by name, email, plan..."
                  value={internshipSearchTerm}
                  onChange={(e) => setInternshipSearchTerm(e.target.value)}
                  className="w-full border-gray-300 rounded-md shadow-sm focus:border-indigo-300 focus:ring focus:ring-indigo-200 focus:ring-opacity-50"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Status</label>
                <select
                  value={internshipStatusFilter}
                  onChange={(e) => setInternshipStatusFilter(e.target.value)}
                  className="w-full border-gray-300 rounded-md shadow-sm focus:border-indigo-300 focus:ring focus:ring-indigo-200 focus:ring-opacity-50"
                >
                  <option value="all">All</option>
                  <option value="Application Request">Application Request</option>
                  <option value="Internship Applications Accepted">Accepted</option>
                  <option value="done">Done</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">From Date</label>
                <input
                  type="date"
                  value={internshipDateFilter.start}
                  onChange={(e) => setInternshipDateFilter({ ...internshipDateFilter, start: e.target.value })}
                  className="w-full border-gray-300 rounded-md shadow-sm focus:border-indigo-300 focus:ring focus:ring-indigo-200 focus:ring-opacity-50"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">To Date</label>
                <input
                  type="date"
                  value={internshipDateFilter.end}
                  onChange={(e) => setInternshipDateFilter({ ...internshipDateFilter, end: e.target.value })}
                  className="w-full border-gray-300 rounded-md shadow-sm focus:border-indigo-300 focus:ring focus:ring-indigo-200 focus:ring-opacity-50"
                />
              </div>
            </div>

            <div className="flex gap-2 items-center mb-4">
              <button
                onClick={clearInternshipFilters}
                className="px-4 py-2 bg-gray-500 text-white rounded-md hover:bg-gray-600 text-sm"
              >
                Clear Filters
              </button>
              <span className="text-sm text-gray-600">
                Showing {filteredInternships.length} of {internshipForms.length} applications
              </span>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Internship Plan
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Primary Student
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Submitted
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Status
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Update Status
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {filteredInternships.map((form) => (
                  <tr key={form._id}>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                      {form.internship?.name || form.selectedPlan || 'N/A'}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {form.primaryStudent?.name || 'N/A'} ({form.primaryStudent?.email || 'N/A'})
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {new Date(form.createdAt).toLocaleDateString()}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      <span
                        className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
                          form.internshipStatus === 'Application Request'
                            ? 'bg-yellow-100 text-yellow-800'
                            : form.internshipStatus === 'done'
                            ? 'bg-green-100 text-green-800'
                            : 'bg-blue-100 text-blue-800'
                        }`}
                      >
                        {form.internshipStatus}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                      <select
                        value={form.internshipStatus}
                        onChange={(e) => handleInternshipStatusChange(form._id, e.target.value)}
                        className="border-gray-300 rounded-md shadow-sm"
                      >
                        <option value="Application Request">Application Request</option>
                        <option value="Internship Applications Accepted">Accepted</option>
                        <option value="done">Done</option>
                      </select>
                    </td>
                  </tr>
                ))}
                {filteredInternships.length === 0 && (
                  <tr>
                    <td colSpan="5" className="px-6 py-4 text-center text-gray-500">
                      No internship applications found matching your filters.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Enhanced Projects Table */}
        <div className="bg-white shadow-lg rounded-lg p-6 mb-6">
          <div className="mb-4">
            <h2 className="text-xl font-semibold text-gray-700 mb-4">Project Requests</h2>
            
            {/* Enhanced Filter Controls */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Search</label>
                <input
                  type="text"
                  placeholder="Search by title, name, email..."
                  value={projectSearchTerm}
                  onChange={(e) => setProjectSearchTerm(e.target.value)}
                  className="w-full border-gray-300 rounded-md shadow-sm focus:border-indigo-300 focus:ring focus:ring-indigo-200 focus:ring-opacity-50"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Status</label>
                <select
                  value={projectStatusFilter}
                  onChange={(e) => setProjectStatusFilter(e.target.value)}
                  className="w-full border-gray-300 rounded-md shadow-sm focus:border-indigo-300 focus:ring focus:ring-indigo-200 focus:ring-opacity-50"
                >
                  <option value="all">All</option>
                  <option value="requested">Requested</option>
                  <option value="request accepted">Request Accepted</option>
                  <option value="work started">Work Started</option>
                  <option value="project done and delivered">Done & Delivered</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">From Date</label>
                <input
                  type="date"
                  value={projectDateFilter.start}
                  onChange={(e) => setProjectDateFilter({ ...projectDateFilter, start: e.target.value })}
                  className="w-full border-gray-300 rounded-md shadow-sm focus:border-indigo-300 focus:ring focus:ring-indigo-200 focus:ring-opacity-50"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">To Date</label>
                <input
                  type="date"
                  value={projectDateFilter.end}
                  onChange={(e) => setProjectDateFilter({ ...projectDateFilter, end: e.target.value })}
                  className="w-full border-gray-300 rounded-md shadow-sm focus:border-indigo-300 focus:ring focus:ring-indigo-200 focus:ring-opacity-50"
                />
              </div>
            </div>

            <div className="flex gap-2 items-center mb-4">
              <button
                onClick={clearProjectFilters}
                className="px-4 py-2 bg-gray-500 text-white rounded-md hover:bg-gray-600 text-sm"
              >
                Clear Filters
              </button>
              <span className="text-sm text-gray-600">
                Showing {filteredProjects.length} of {forms.filter(f => f.formType === 'Project').length} projects
              </span>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Project Title
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    User
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Submitted
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Status
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Update Status
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {filteredProjects.map((form) => (
                  <tr key={form._id}>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                      {form.projectTitle || 'N/A'}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {form.user?.name || 'N/A'} ({form.user?.email || 'N/A'})
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {new Date(form.createdAt).toLocaleDateString()}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      <span
                        className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
                          form.status === 'requested'
                            ? 'bg-yellow-100 text-yellow-800'
                            : form.status === 'project done and delivered'
                            ? 'bg-green-100 text-green-800'
                            : 'bg-blue-100 text-blue-800'
                        }`}
                      >
                        {form.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                      <select
                        value={form.status}
                        onChange={(e) => handleStatusChange(form._id, e.target.value)}
                        className="border-gray-300 rounded-md shadow-sm"
                      >
                        <option value="requested">Requested</option>
                        <option value="request accepted">Request Accepted</option>
                        <option value="work started">Work Started</option>
                        <option value="project done and delivered">Done & Delivered</option>
                      </select>
                    </td>
                  </tr>
                ))}
                {filteredProjects.length === 0 && (
                  <tr>
                    <td colSpan="5" className="px-6 py-4 text-center text-gray-500">
                      No projects found matching your filters.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div> 
      </div>   
    </div>     
  );
};

export default AdminDashboard;