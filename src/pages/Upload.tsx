import { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import './Upload.scss';

export default function Upload() {
    const navigate = useNavigate();
    const [selectedFile, setSelectedFile] = useState<File | null>(null);
    const [uploading, setUploading] = useState(false);
    const [uploadStatus, setUploadStatus] = useState<string | null>(null);
    const fileInputRef = useRef<HTMLInputElement>(null);

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            setSelectedFile(file);
            setUploadStatus(null);
        }
    };

    const handleUpload = async () => {
        if (selectedFile) {
            setUploading(true);
            setUploadStatus(null);

            console.log(selectedFile);  

            const formData = new FormData();
            formData.append('file', selectedFile);

            try {
                const response = await fetch('http://13.217.91.189:8080/api/upload', {
                    method: 'POST',
                    body: formData
                });

                if (response.ok) {
                    const data = await response.text();
                    setUploadStatus(data);
                    alert(data);
                } else {
                    const error = await response.text();
                    setUploadStatus(`Upload failed: ${error}`);
                    alert(`Upload failed: ${error}`);
                }
            } catch (error) {
                const errorMessage = error instanceof Error ? error.message : 'Unknown error';
                setUploadStatus(`Error: ${errorMessage}`);
                alert(`Error: ${errorMessage}`);
            } finally {
                setUploading(false);
            }
        }
    };

    const handleLogout = () => {
        navigate('/login');
    };

    return (
        <div className="upload-container">
            <button className="logout-button" onClick={handleLogout}>
                Logout
            </button>
            <div className="upload-box">
                <h2>File Upload</h2>
                <div
                    className="upload-area"
                    onClick={() => fileInputRef.current?.click()}
                >
                    {selectedFile ? (
                        <div className="file-selected">
                            <span className="upload-icon">📄</span>
                            <p>{selectedFile.name}</p>
                        </div>
                    ) : (
                        <div className="upload-placeholder">
                            <span className="upload-icon">📁</span>
                            <p>Click to select a file</p>
                        </div>
                    )}
                </div>
                <input
                    ref={fileInputRef}
                    type="file"
                    onChange={handleFileChange}
                    style={{ display: 'none' }}
                />
                {uploadStatus && (
                    <p className="upload-status">{uploadStatus}</p>
                )}
                <button
                    className="upload-button"
                    onClick={handleUpload}
                    disabled={!selectedFile || uploading}
                >
                    {uploading ? 'Uploading...' : 'Upload File'}
                </button>
            </div>
        </div>
    );
}