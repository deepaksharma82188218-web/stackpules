import React, { useState } from 'react';
import { MoreVertical, Plus, Search, Edit2, Trash2, ArrowUpDown, UserPlus, Download } from 'lucide-react';

// Mock data
const mockUsers = [
  { id: 1, name: 'John Doe', email: 'john.doe@example.com', department: 'IT', role: 'Admin', status: 'Active' },
  { id: 2, name: 'Jane Smith', email: 'jane.smith@example.com', department: 'HR', role: 'User', status: 'Active' },
  { id: 3, name: 'Michael Johnson', email: 'michael.johnson@example.com', department: 'Finance', role: 'User', status: 'Inactive' },
  { id: 4, name: 'Emily Davis', email: 'emily.davis@example.com', department: 'Marketing', role: 'User', status: 'Active' },
  { id: 5, name: 'Robert Wilson', email: 'robert.wilson@example.com', department: 'Operations', role: 'Manager', status: 'Active' },
];

const UserManagement = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [showAddUserModal, setShowAddUserModal] = useState(false);
  const [showImportModal, setShowImportModal] = useState(false);

  // Filter users based on search term
  const filteredUsers = mockUsers.filter(
    (user) =>
      user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.department.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.role.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div>
      <div className="mb-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">User Management</h1>
          <p className="text-gray-600 mt-1">Manage system users and their access</p>
        </div>
        <div className="flex gap-3">
          <button
            onClick={() => setShowImportModal(true)}
            className="btn-secondary flex items-center gap-2"
          >
            <Download size={16} />
            <span>Import from Sheets</span>
          </button>
          <button
            onClick={() => setShowAddUserModal(true)}
            className="btn-primary flex items-center gap-2"
          >
            <UserPlus size={16} />
            <span>Add User</span>
          </button>
        </div>
      </div>

      <div className="card mb-6 overflow-visible">
        <div className="p-4 border-b border-gray-200">
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Search className="h-5 w-5 text-gray-400" />
            </div>
            <input
              type="text"
              placeholder="Search users..."
              className="pl-10 input"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                {['Name', 'Email', 'Department', 'Role', 'Status', 'Actions'].map((header, index) => (
                  <th
                    key={index}
                    scope="col"
                    className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                  >
                    <div className="flex items-center gap-1">
                      {header}
                      {header !== 'Actions' && (
                        <button className="text-gray-400 hover:text-gray-600">
                          <ArrowUpDown size={14} />
                        </button>
                      )}
                    </div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {filteredUsers.length > 0 ? (
                filteredUsers.map((user) => (
                  <tr key={user.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        <div className="h-8 w-8 rounded-full bg-primary-100 flex items-center justify-center text-primary-600">
                          {user.name.charAt(0)}
                        </div>
                        <div className="ml-4">
                          <div className="text-sm font-medium text-gray-900">{user.name}</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-500">{user.email}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-900">{user.department}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-900">{user.role}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
                        user.status === 'Active' 
                          ? 'bg-success-100 text-success-800' 
                          : 'bg-gray-100 text-gray-800'
                      }`}>
                        {user.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                      <div className="flex gap-2">
                        <button
                          className="text-gray-500 hover:text-primary-500 focus:outline-none"
                          title="Edit User"
                        >
                          <Edit2 size={16} />
                        </button>
                        <button
                          className="text-gray-500 hover:text-error-500 focus:outline-none"
                          title="Delete User"
                        >
                          <Trash2 size={16} />
                        </button>
                        <button
                          className="text-gray-500 hover:text-gray-700 focus:outline-none"
                          title="More options"
                        >
                          <MoreVertical size={16} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={6} className="px-6 py-4 text-center text-gray-500">
                    No users found matching your search
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
        <div className="px-6 py-3 flex items-center justify-between border-t border-gray-200 bg-white">
          <div className="flex items-center">
            <p className="text-sm text-gray-700">
              Showing <span className="font-medium">5</span> of <span className="font-medium">42</span> users
            </p>
          </div>
          <div className="flex gap-2">
            <button
              className="btn-secondary px-3 py-1 text-sm"
              disabled={true}
            >
              Previous
            </button>
            <button
              className="btn-secondary px-3 py-1 text-sm"
            >
              Next
            </button>
          </div>
        </div>
      </div>

      {/* Google Sheets Integration Information */}
      <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200 mb-6">
        <div className="flex items-start gap-4">
          <div className="flex-shrink-0 w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center text-primary-600">
            <Download size={24} />
          </div>
          <div>
            <h3 className="text-lg font-medium text-gray-900 mb-1">Google Sheets Integration</h3>
            <p className="text-gray-600 mb-3">
              Import and manage user data directly from Google Sheets. Keep your employee database in sync with your spreadsheets.
            </p>
            <div className="text-sm text-gray-500 space-y-1">
              <p>Last synced: <span className="font-medium">Today at 9:45 AM</span></p>
              <p>Connected sheet: <span className="font-medium text-primary-500">Employees-2025.xlsx</span></p>
            </div>
          </div>
        </div>
      </div>

      {/* Import from Google Sheets Modal */}
      {showImportModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg max-w-lg w-full animate-slide-up">
            <div className="p-6">
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-xl font-semibold text-gray-900">Import from Google Sheets</h3>
                <button 
                  onClick={() => setShowImportModal(false)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <X size={20} />
                </button>
              </div>
              
              <div className="space-y-4 mb-6">
                <div>
                  <label className="label">Google Sheet URL</label>
                  <input type="text" className="input" placeholder="https://docs.google.com/spreadsheets/d/..." />
                  <p className="mt-1 text-xs text-gray-500">Paste the URL of your Google Sheet that contains user data</p>
                </div>
                
                <div>
                  <label className="label">Sheet Name</label>
                  <input type="text" className="input" placeholder="Employees" />
                  <p className="mt-1 text-xs text-gray-500">Enter the name of the specific sheet to import</p>
                </div>
                
                <div className="flex items-center">
                  <input
                    id="has-header"
                    type="checkbox"
                    className="h-4 w-4 rounded border-gray-300 text-primary-600 focus:ring-primary-500"
                    defaultChecked
                  />
                  <label htmlFor="has-header" className="ml-2 block text-sm text-gray-700">
                    First row contains headers
                  </label>
                </div>
              </div>
              
              <div className="flex justify-end gap-2">
                <button
                  onClick={() => setShowImportModal(false)}
                  className="btn-secondary"
                >
                  Cancel
                </button>
                <button className="btn-primary">Import Users</button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Add User Modal */}
      {showAddUserModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg max-w-lg w-full animate-slide-up">
            <div className="p-6">
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-xl font-semibold text-gray-900">Add New User</h3>
                <button 
                  onClick={() => setShowAddUserModal(false)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <X size={20} />
                </button>
              </div>
              
              <div className="space-y-4 mb-6">
                <div>
                  <label className="label">Full Name</label>
                  <input type="text" className="input" placeholder="John Doe" />
                </div>
                
                <div>
                  <label className="label">Email Address</label>
                  <input type="email" className="input" placeholder="john.doe@example.com" />
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="label">Department</label>
                    <select className="input">
                      <option value="">Select Department</option>
                      <option value="IT">IT</option>
                      <option value="HR">HR</option>
                      <option value="Finance">Finance</option>
                      <option value="Marketing">Marketing</option>
                      <option value="Operations">Operations</option>
                    </select>
                  </div>
                  
                  <div>
                    <label className="label">Role</label>
                    <select className="input">
                      <option value="">Select Role</option>
                      <option value="Admin">Admin</option>
                      <option value="Manager">Manager</option>
                      <option value="User">User</option>
                    </select>
                  </div>
                </div>
              </div>
              
              <div className="flex justify-end gap-2">
                <button
                  onClick={() => setShowAddUserModal(false)}
                  className="btn-secondary"
                >
                  Cancel
                </button>
                <button className="btn-primary">Add User</button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default UserManagement;