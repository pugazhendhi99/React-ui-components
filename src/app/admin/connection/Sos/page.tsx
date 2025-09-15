"use client"
import React, { useState } from 'react';
import './style.scss';

interface UploadedFile {
  id: string;
  name: string;
  url: string;
  type: string;
  size: number;
}

const SOS = () => {
  const [uploadedFiles, setUploadedFiles] = useState<UploadedFile[]>([]);
  const [error, setError] = useState('');

  const handleFileUpload = (files: File[]) => {
    setError('');

    const validFiles = files.filter((file) => {
      const isValidType = ['image/jpeg', 'image/png', 'application/pdf'].includes(file.type);
      const isValidSize = file.size <= 500 * 1024; // 500KB limit

      if (!isValidType) setError('Only JPG, PNG, and PDF files are allowed');
      if (!isValidSize) setError('File size must be less than 500KB');

      return isValidType && isValidSize;
    });

    if (validFiles.length === 0) return;

    const fileReaders = validFiles.map((file) => {
      return new Promise<UploadedFile>((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => {
          const base64Url = reader.result as string;
          console.log('Uploaded file:', {
            name: file.name,
            type: file.type,
            size: (file.size / 1024).toFixed(2) + 'KB',
            base64Preview: base64Url.substring(0, 50) + '...' // Preview first 50 chars
          });
          resolve({
            id: Date.now() + '-' + Math.random().toString(36).substr(2, 9),
            name: file.name,
            url: base64Url,
            type: file.type,
            size: file.size
          });
        };
        reader.onerror = () => {
          reject(new Error('File reading failed'));
        };
        reader.readAsDataURL(file);
      });
    });

    Promise.all(fileReaders)
      .then((newFiles) => {
        setUploadedFiles((prevFiles) => [...prevFiles, ...newFiles]);
      })
      .catch((err) => {
        setError('Error processing files');
        console.error(err);
      });
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      handleFileUpload(Array.from(e.target.files));
      e.target.value = '';
    }
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    if (e.dataTransfer.files) {
      handleFileUpload(Array.from(e.dataTransfer.files));
    }
  };

  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
  };

  const handleDeleteFile = (id: string) => {
    setUploadedFiles((prevFiles) => prevFiles.filter((file) => file.id !== id));
  };

  return (
    <div className="upload-container">
      <h1>Upload Files:</h1>
      <p className="file-requirements">Maximum file size: 500KB (Supports: JPG, PNG, PDF)</p>
      <div className="divider" />

      <div
        className="drop-zone"
        onDrop={handleDrop}
        onDragOver={handleDragOver}
      >
        <input
          type="file"
          id="file-upload"
          multiple
          onChange={handleInputChange}
          accept=".jpg,.jpeg,.png,.pdf"
        />
        <label htmlFor="file-upload">
          <p>Drag and drop file here</p>
          <p>or</p>
          <p>Click to browse files</p>
        </label>
      </div>

      <div className="divider" />

      {error && <p className="error-message">{error}</p>}

      <div className="uploaded-files-section">
        <h1>Uploaded Files: {uploadedFiles.length > 0 && `(${uploadedFiles.length} files, ${(uploadedFiles.reduce((sum, file) => sum + file.size, 0) / 1024)}KB total)`}</h1>
        {uploadedFiles.length === 0 ? (
          <p className="no-files">No files uploaded yet</p>
        ) : (
          <div className="scroll-container">
            <div className="files-grid">
              {uploadedFiles.map((file) => (
                <div key={file.id} className="file-item">
                  <button
                    className="delete-btn"
                    onClick={() => handleDeleteFile(file.id)}
                    aria-label="Delete file"
                  >
                    ×
                  </button>
                  <div className="file-info">
                    <span className="file-size">{(file.size / 1024).toFixed(2)}KB</span>
                    {file.type.startsWith('image/') ? (
                      <img
                        src={file.url}
                        alt={file.name}
                      />
                    ) : (
                      <div className="doc-file">
                        <span>📄</span>
                        <p>{file.name}</p>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default SOS;