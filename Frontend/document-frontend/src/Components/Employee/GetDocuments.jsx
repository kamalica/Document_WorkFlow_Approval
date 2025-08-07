import React, { useEffect, useState } from 'react';
import axios from '../../RefreshToken';

const EmployeeDocuments = () => {
  const [documents, setDocuments] = useState({
    approved: [],
    pending: [],
    rejected: [],
  });

  const [expandedSections, setExpandedSections] = useState({
    approved: false,
    pending: false,
    rejected: false,
  });

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDocuments = async () => {
      try {
        const response = await axios.get('http://localhost:8000/emp/my-documents');
        setDocuments(response.data.documents);
      } catch (err) {
        console.error('Error fetching documents:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchDocuments();
  }, []);

  const toggleSection = (section) => {
    setExpandedSections((prev) => ({
      ...prev,
      [section]: !prev[section],
    }));
  };

  const renderDocuments = (type) => {
    const docArray = documents[type];

    if (!docArray || docArray.length === 0) {
      return <p className="text-gray-500 italic">No documents in this category</p>;
    }

    return (
      <ul className="space-y-4 mt-4">
        {docArray.map((doc) => (
          <li key={doc.document_id} className="bg-white p-4 rounded-xl shadow border border-gray-200">
            <h3 className="text-[#003B91] font-bold text-lg mb-1">{doc.original_name}</h3>
            <p className="text-sm">Version: <strong>{doc.version}</strong></p>
            <p className="text-sm">Uploaded At: {new Date(doc.uploaded_at).toLocaleString()}</p>
            <a
              href={`http://localhost:8000/${doc.file_path}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-600 underline text-sm mt-1 inline-block"
            >
              View Original File
            </a>

            {type === 'approved' && doc.review_file_path && (
              <div className="mt-2">
                <a
                  href={`http://localhost:8000/${doc.review_file_path}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-green-600 underline text-sm"
                >
                  Download Approved Version
                </a>
              </div>
            )}

            {type === 'rejected' && doc.review_feedback && (
              <div className="mt-2 bg-red-50 border border-red-300 p-3 rounded">
                <p className="text-red-800 text-sm"><strong>Reason for Rejection:</strong></p>
                <p className="text-red-700 text-sm">{doc.review_feedback}</p>
              </div>
            )}

            {type === 'pending' && (
              <div className="mt-2 bg-yellow-50 border border-yellow-300 p-3 rounded">
                <p className="text-yellow-800 text-sm">This document is under review.</p>
              </div>
            )}
          </li>
        ))}
      </ul>
    );
  };

  if (loading) {
    return (
      <div className="text-center mt-10 text-[#003B91] font-semibold text-lg">
        Loading documents...
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto mt-8 p-6 bg-gray-100 rounded-xl shadow-md">
      <h1 className="text-2xl font-bold text-[#003B91] mb-6 text-center">My Uploaded Documents</h1>

      {['approved', 'pending', 'rejected'].map((section) => (
        <div key={section} className="mb-6">
          <button
            onClick={() => toggleSection(section)}
            className="w-full text-left p-4 rounded-xl bg-[#003B91] text-white font-semibold hover:bg-blue-900 transition"
          >
            {section === 'approved' && ' Approved Documents'}
            {section === 'pending' && ' Pending Review'}
            {section === 'rejected' && 'Rejected Documents'}
          </button>

          {expandedSections[section] && (
            <div className="mt-2">
              {renderDocuments(section)}
            </div>
          )}
        </div>
      ))}
    </div>
  );
};

export default EmployeeDocuments;
