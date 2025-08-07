import React, { useState } from 'react';
import axios from '../../RefreshToken';

const EmployeeUpload = () => {
  const [description, setDescription] = useState('');
  const [file, setFile] = useState(null);
  const [version, setVersion] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];
    const allowedTypes = ['application/pdf', 
                          'application/vnd.openxmlformats-officedocument.wordprocessingml.document'];

    if (selectedFile && !allowedTypes.includes(selectedFile.type)) {
      setError('Only PDF and DOCX files are allowed');
      setFile(null);
      return;
    }

    setFile(selectedFile);
    setError('');
  };

  const handleUpload = async () => {
    const token = localStorage.getItem('token'); 
    if (!file || !description || !version) {
      setError('All fields are required');
      return;
    }

    const formData = new FormData();
    formData.append('employee_id', localStorage.getItem('employee_id'));
    formData.append('description', description);
    formData.append('version', version);
    formData.append('document', file);

    try {
      const res = await axios.post('http://localhost:8000/doc/upload', formData, {
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'multipart/form-data',
        },
        withCredentials: true
      });
      setMessage(res.data.message);
      setError('');
    } catch (err) {
      setMessage('');
      setError(err.response?.data?.error || 'Upload failed');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="p-5 w-full max-w-md bg-white rounded shadow">
        <h2 className="text-xl font-semibold mb-4 text-center text-[#003B91]">Upload Document</h2>

        <input
          type="text"
          placeholder="Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          className="w-full p-2 border rounded mb-3"
        />

        <input
          type="text"
          placeholder="Version (e.g., 1.0)"
          value={version}
          onChange={(e) => setVersion(e.target.value)}
          className="w-full p-2 border rounded mb-3"
        />

        <input
          type="file"
          onChange={handleFileChange}
          accept=".pdf,.docx"
          className="w-full p-2 border rounded mb-3"
        />

        <button
          onClick={handleUpload}
          className="bg-[#003B91] text-white px-4 py-2 w-full rounded hover:bg-blue-900"
        >
          Upload
        </button>

        {message && <p className="text-green-600 mt-2 text-center">{message}</p>}
        {error && <p className="text-red-600 mt-2 text-center">{error}</p>}
      </div>
    </div>
  );
};

export default EmployeeUpload;
