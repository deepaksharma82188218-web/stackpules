import React, { useState } from 'react';
import { Search, Filter, Plus, Download, Upload, X, ArrowUpDown, Edit2, Trash2 } from 'lucide-react';

// Mock data for employee logs
const mockLogs = [
  { 
    id: 1, 
    employeeId: 'EMP001',
    employeeName: 'John Doe',
    date: '2025-03-15',
    timeIn: '09:00',
    timeOut: '17:30',
    status: 'Present',
    notes: 'Regular day'
  },
  { 
    id: 2, 
    employeeId: 'EMP002',
    employeeName: 'Jane Smith',
    date: '2025-03-15',
    timeIn: '08:45',
    timeOut: '17:15',
    status: 'Present',
    notes: 'Early arrival'
  },
  { 
    id: 3, 
    employeeId: 'EMP003',
    employeeName: 'Michael Johnson',
    date: '2025-03-15',
    timeIn: '09:30',
    timeOut: '18:00',
    status: 'Late',
    notes: 'Traffic delay'
  }
];

const EmployeeLogs = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [showAddModal, setShowAddModal] = useState(false);
  const [showImportModal, setShowImportModal] = useState(false);
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);

  // Filter logs based on search term
  const filteredLogs = mockLogs.filter(
    (log) =>
      log.employeeName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      log.employeeId.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div>
      <div className="mb-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">Employee Logs</h1>
          <p className="text-gray-600 mt-1">Track employee attendance and activities</p>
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
            onClick={() => setShowAddModal(true)}
            className="btn-primary flex items-center gap-2"
          >
            <Plus size={16} />
            <span>Add Log Entry</span>
          </button>
        </div>
      </div>

      <div className="card mb-6">
        <div className="p-4 border-b border-gray-200">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Search className="h-5 w-5 text-gray-400" />
              </div>
              <input
                type="text"
                placeholder="Search employees..."
                className="pl-10 input"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Filter className="h-5 w-5 text-gray-400" />
              </div>
              <select className="pl-10 input">
                <option value="all">All Status</option>
                <option value="present">Present</option>
                <option value="absent">Absent</option>
                <option value="late">Late</option>
              </select>
            </div>
            <div>
              <input
                type="date"
                className="input"
                value={selectedDate}
                onChange={(e) => setSelectedDate(e.target.value)}
              />
            </div>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                {['Employee ID', 'Name', 'Date', 'Time In', 'Time Out', 'Status', 'Notes', 'Actions'].map((header) => (
                  <th
                    key={header}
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
              {filteredLogs.map((log) => (
                <tr key={log.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{log.employeeId}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{log.employeeName}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{log.date}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{log.timeIn}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{log.timeOut}</td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
                      log.status === 'Present'
                        ? 'bg-success-100 text-success-800'
                        : log.status === 'Late'
                        ? 'bg-warning-100 text-warning-800'
                        : 'bg-error-100 text-error-800'
                    }`}>
                      {log.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{log.notes}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                    <div className="flex gap-2">
                      <button
                        className="text-gray-500 hover:text-primary-500"
                        title="Edit Log"
                      >
                        <Edit2 size={16} />
                      </button>
                      <button
                        className="text-gray-500 hover:text-error-500"
                        title="Delete Log"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Google Sheets Integration Card */}
      <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
        <div className="flex items-start gap-4">
          <div className="flex-shrink-0 w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center text-primary-600">
            <Download size={24} />
          </div>
          <div>
            <h3 className="text-lg font-medium text-gray-900 mb-1">Google Sheets Integration</h3>
            <p className="text-gray-600 mb-3">
              Import and export employee logs directly from Google Sheets. Keep your attendance records synchronized and up to date.
            </p>
            <div className="text-sm text-gray-500 space-y-1">
              <p>Last synced: <span className="font-medium">Today at 10:30 AM</span></p>
              <p>Connected sheet: <span className="font-medium text-primary-500">Employee-Logs-2025.xlsx</span></p>
            </div>
          </div>
        </div>
      </div>

      {/* Add Log Modal */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg max-w-lg w-full animate-slide-up">
            <div className="p-6">
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-xl font-semibold text-gray-900">Add Log Entry</h3>
                <button 
                  onClick={() => setShowAddModal(false)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <X size={20} />
                </button>
              </div>
              
              <div className="space-y-4 mb-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="label">Employee ID</label>
                    <input type="text" className="input" placeholder="EMP001" />
                  </div>
                  <div>
                    <label className="label">Employee Name</label>
                    <input type="text" className="input" placeholder="John Doe" />
                  </div>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="label">Date</label>
                    <input type="date" className="input" />
                  </div>
                  <div>
                    <label className="label">Status</label>
                    <select className="input">
                      <option value="present">Present</option>
                      <option value="absent">Absent</option>
                      <option value="late">Late</option>
                    </select>
                  </div>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="label">Time In</label>
                    <input type="time" className="input" />
                  </div>
                  <div>
                    <label className="label">Time Out</label>
                    <input type="time" className="input" />
                  </div>
                </div>
                
                <div>
                  <label className="label">Notes</label>
                  <textarea className="input" rows={3} placeholder="Add any additional notes here"></textarea>
                </div>
              </div>
              
              <div className="flex justify-end gap-2">
                <button
                  onClick={() => setShowAddModal(false)}
                  className="btn-secondary"
                >
                  Cancel
                </button>
                <button className="btn-primary">Add Entry</button>
              </div>
            </div>
          </div>
        </div>
      )}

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
                  <p className="mt-1 text-xs text-gray-500">Paste the URL of your Google Sheet containing employee logs</p>
                </div>
                
                <div>
                  <label className="label">Sheet Name</label>
                  <input type="text" className="input" placeholder="March 2025" />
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
                <button className="btn-primary">Import Logs</button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default EmployeeLogs;