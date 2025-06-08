import React, { useState, useEffect } from 'react';
import { documentService } from '../services/backendService';

const DocumentList = () => {
  const [documents, setDocuments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchDocuments();
  }, []);

  const fetchDocuments = async () => {
    try {
      setLoading(true);
      const result = await documentService.getDocuments({
        page: 1,
        limit: 10,
        sortBy: "uploadDate",
        sortOrder: "desc"
      });
      setDocuments(result.items);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleVerify = async (documentId) => {
    try {
      await documentService.verifyDocument(documentId);
      fetchDocuments();
    } catch (err) {
      setError(err.message);
    }
  };

  if (loading) return <div>Loading documents...</div>;
  if (error) return <div className="error">{error}</div>;

  return (
    <div className="document-list">
      <h2>Documents</h2>
      {documents.length === 0 ? (
        <p>No documents found</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>File Name</th>
              <th>Status</th>
              <th>Upload Date</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {documents.map((doc) => (
              <tr key={doc.id}>
                <td>{doc.fileName}</td>
                <td>{doc.status}</td>
                <td>{new Date(doc.uploadDate).toLocaleDateString()}</td>
                <td>
                  <button
                    onClick={() => handleVerify(doc.id)}
                    disabled={doc.status === "Verified"}
                  >
                    {doc.status === "Verified" ? "Verified" : "Verify"}
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default DocumentList; 