import React, { useState } from 'react';
import { documentService } from '../services/backendService';

const DocumentUpload = () => {
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleFileChange = (event) => {
    setFile(event.target.files[0]);
  };

  const handleUpload = async () => {
    if (!file) {
      setError('Please select a file');
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const arrayBuffer = await file.arrayBuffer();
      const fileContent = new Uint8Array(arrayBuffer);

      const request = {
        fileName: file.name,
        fileContent: Array.from(fileContent),
        fileType: file.type,
        metadata: {
          key: "description",
          value: "Uploaded document"
        },
        accessControl: {
          isPublic: false,
          allowedRoles: [],
          allowedInstitutions: [],
          ipWhitelist: [],
          apiKeyRequired: false
        },
        tags: ["uploaded"],
        expiryDate: null
      };

      const result = await documentService.uploadDocument(request);
      console.log('Document uploaded:', result);
      
      
      setFile(null);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="document-upload">
      <h2>Upload Document</h2>
      {error && <div className="error">{error}</div>}
      <input
        type="file"
        onChange={handleFileChange}
        disabled={loading}
      />
      <button
        onClick={handleUpload}
        disabled={!file || loading}
      >
        {loading ? 'Uploading...' : 'Upload'}
      </button>
    </div>
  );
};

export default DocumentUpload; 