import React, { useState } from 'react';
import { FileText, Upload, Download, Search, Filter, X, Eye, Trash2 } from 'lucide-react';

// Mock data
const mockDocuments = [
  { id: 1, name: 'Employee Handbook 2025.pdf', type: 'PDF', size: '2.4 MB', uploadedBy: 'John Doe', uploadDate: '2025-03-12', category: 'Policies' },
  { id: 2, name: 'Quarterly Report Q1.pdf', type: 'PDF', size: '5.7 MB', uploadedBy: 'Jane Smith', uploadDate: '2025-04-05', category: 'Reports' },
  { id: 3, name: 'Annual Review Form.pdf', type: 'PDF', size: '1.2 MB', uploadedBy: 'Michael Johnson', uploadDate: '2025-03-28', category: 'Forms' },
  { id: 4, name: 'Onboarding Checklist.pdf', type: 'PDF', size: '0.8 MB', uploadedBy: 'Emily Davis', uploadDate: '2025-02-15', category: 'Forms' },
  { id: 5, name: 'Travel Expense Policy.pdf', type: 'PDF', size: '1.5 MB', uploadedBy: 'Robert Wilson', uploadDate: '2025-01-30', category: 'Policies' },
];

const Documents = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [showUploadModal, setShowUploadModal] = useState(false);
  const [showViewModal, setShowViewModal] = useState(false);
  const [selectedDocument, setSelectedDocument] = useState<typeof mockDocuments[0] | null>(null);

  // Filter documents based on search term and category
  const filteredDocuments = mockDocuments.filter((doc) => {
    const matchesSearch = doc.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || doc.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const handleViewDocument = (document: typeof mockDocuments[0]) => {
    setSelectedDocument(document);
    setShowViewModal(true);
  };

  return (
    <div>
      <div className="mb-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">Documents</h1>
          <p className="text-gray-600 mt-1">Manage and access company documents</p>
        </div>
        <button
          onClick={() => setShowUploadModal(true)}
          className="btn-primary flex items-center gap-2"
        >
          <Upload size={16} />
          <span>Upload Document</span>
        </button>
      </div>

      <div className="bg-white rounded-lg shadow-sm mb-6">
        <div className="p-4 border-b border-gray-200 flex flex-col sm:flex-row gap-4">
          <div className="relative flex-grow">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Search className="h-5 w-5 text-gray-400" />
            </div>
            <input
              type="text"
              placeholder="Search documents..."
              className="pl-10 input"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <div className="sm:w-56">
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Filter className="h-5 w-5 text-gray-400" />
              </div>
              <select
                className="pl-10 input"
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
              >
                <option value="All">All Categories</option>
                <option value="Policies">Policies</option>
                <option value="Forms">Forms</option>
                <option value="Reports">Reports</option>
              </select>
            </div>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Name
                </th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Category
                </th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Size
                </th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Uploaded By
                </th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Date
                </th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {filteredDocuments.length > 0 ? (
                filteredDocuments.map((document) => (
                  <tr key={document.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        <div className="flex-shrink-0 h-8 w-8 bg-primary-100 rounded-md flex items-center justify-center text-primary-600">
                          <FileText size={18} />
                        </div>
                        <div className="ml-3">
                          <div className="text-sm font-medium text-gray-900">{document.name}</div>
                          <div className="text-xs text-gray-500">{document.type}</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className="px-2.5 py-0.5 inline-flex text-xs leading-5 font-medium rounded-full bg-gray-100 text-gray-800">
                        {document.category}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {document.size}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {document.uploadedBy}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {new Date(document.uploadDate).toLocaleDateString()}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                      <div className="flex space-x-3">
                        <button
                          onClick={() => handleViewDocument(document)}
                          className="text-primary-500 hover:text-primary-700"
                          title="View"
                        >
                          <Eye size={16} />
                        </button>
                        <button
                          className="text-gray-500 hover:text-gray-700"
                          title="Download"
                        >
                          <Download size={16} />
                        </button>
                        <button
                          className="text-error-500 hover:text-error-700"
                          title="Delete"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={6} className="px-6 py-4 text-center text-gray-500">
                    No documents found matching your search
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
        <div className="px-6 py-3 flex items-center justify-between border-t border-gray-200 bg-white">
          <div className="flex items-center">
            <p className="text-sm text-gray-700">
              Showing <span className="font-medium">{filteredDocuments.length}</span> of <span className="font-medium">{mockDocuments.length}</span> documents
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

      {/* Upload Document Modal */}
      {showUploadModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg max-w-lg w-full animate-slide-up">
            <div className="p-6">
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-xl font-semibold text-gray-900">Upload Document</h3>
                <button 
                  onClick={() => setShowUploadModal(false)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <X size={20} />
                </button>
              </div>
              
              <div className="space-y-4 mb-6">
                <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 flex flex-col items-center justify-center">
                  <Upload className="h-10 w-10 text-gray-400 mb-3" />
                  <p className="text-sm text-gray-600 mb-2">Drag and drop your file here, or</p>
                  <button className="btn-primary text-sm py-1">Browse Files</button>
                  <p className="text-xs text-gray-500 mt-3">PDF files only, max 10MB</p>
                </div>
                
                <div>
                  <label className="label">Document Name</label>
                  <input type="text" className="input" placeholder="e.g., Employee Handbook 2025" />
                </div>
                
                <div>
                  <label className="label">Category</label>
                  <select className="input">
                    <option value="">Select Category</option>
                    <option value="Policies">Policies</option>
                    <option value="Forms">Forms</option>
                    <option value="Reports">Reports</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
                
                <div>
                  <label className="label">Description (Optional)</label>
                  <textarea className="input" rows={3} placeholder="Brief description of the document"></textarea>
                </div>
              </div>
              
              <div className="flex justify-end gap-2">
                <button
                  onClick={() => setShowUploadModal(false)}
                  className="btn-secondary"
                >
                  Cancel
                </button>
                <button className="btn-primary">Upload</button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* View Document Modal */}
      {showViewModal && selectedDocument && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg max-w-4xl w-full h-[80vh] flex flex-col animate-slide-up">
            <div className="p-4 border-b border-gray-200 flex justify-between items-center">
              <h3 className="text-lg font-semibold text-gray-900">{selectedDocument.name}</h3>
              <div className="flex items-center gap-3">
                <button
                  className="flex items-center gap-1 text-sm text-primary-500 hover:text-primary-700"
                  title="Download"
                >
                  <Download size={16} />
                  <span>Download</span>
                </button>
                <button 
                  onClick={() => setShowViewModal(false)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <X size={20} />
                </button>
              </div>
            </div>
            
            <div className="flex-1 p-4 overflow-auto bg-gray-100 flex items-center justify-center">
              <div className="max-w-2xl w-full bg-white shadow-md rounded-md p-8">
                <div className="flex flex-col items-center justify-center">
                  <FileText size={64} className="text-gray-300 mb-4" />
                  <p className="text-gray-600 text-center mb-4">
                    PDF preview not available in this demo. In a production environment, this would show the actual PDF document.
                  </p>
                  <div className="text-sm text-gray-500 space-y-1 text-center">
                    <p><span className="font-medium">Category:</span> {selectedDocument.category}</p>
                    <p><span className="font-medium">Uploaded by:</span> {selectedDocument.uploadedBy}</p>
                    <p><span className="font-medium">Upload date:</span> {new Date(selectedDocument.uploadDate).toLocaleDateString()}</p>
                    <p><span className="font-medium">File size:</span> {selectedDocument.size}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Documents;