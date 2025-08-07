import React, { useEffect, useState } from 'react';
import axios from '../../RefreshToken';

const EmployeePendingDocs = () => {
  const [documents, setDocuments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState('');

  useEffect(() => {
    const fetchPendingDocs = async () => {
      try {
        const res = await axios.get('/pending/docs'); // pending docs API
        setDocuments(res.data);
      } catch (err) {
        console.error('Error fetching pending docs:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchPendingDocs();
  }, []);

  const handleReview = async (documentId) => {
    try {
      setMessage(`Sending document ${documentId} for review...`);
      const res = await axios.post('/docs/response', { document_id: documentId });

      setMessage(`Document ${documentId} sent successfully for review.`);

      // Remove the reviewed document from list
      setDocuments((prev) => prev.filter((doc) => doc.document_id !== documentId));
    } catch (err) {
      console.error('Error sending for review:', err);
      setMessage('Error while sending document for review.');
    }
  };

  if (loading) return <p className="text-[#003B91] font-semibold">Loading pending documents...</p>;

  if (documents.length === 0)
    return <p className="text-gray-600 font-medium">No pending documents found.</p>;

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold text-[#003B91] mb-4">Pending Documents for Review</h2>

      {message && (
        <div className="mb-4 p-2 bg-blue-100 text-blue-800 rounded-md">{message}</div>
      )}

      <ul className="space-y-4">
        {documents.map((doc) => (
          <li
            key={doc.document_id}
            className="bg-white rounded-xl shadow-md p-4 border border-gray-200"
          >
            <p><strong>Employee ID:</strong> {doc.employee_id}</p>
            <p><strong>Version:</strong> {doc.version}</p>
            <p><strong>Uploaded At:</strong> {new Date(doc.uploaded_at).toLocaleString()}</p>

            <div className="flex items-center gap-4 mt-2">
              <a
                href={`http://localhost:8000/${doc.file_path.replace(/\\/g, '/')}`}
                target="_blank"
                rel="noreferrer"
                className="text-[#003B91] underline font-medium"
              >
                View Document
              </a>

              <button
                onClick={() => handleReview(doc.document_id)}
                className="bg-[#003B91] text-white px-4 py-1 rounded-lg shadow hover:bg-[#002a66] transition"
              >
                Review
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default EmployeePendingDocs;
