import { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import './Upload.scss';

export default function Upload() {
    const navigate = useNavigate();
    const [preview, setPreview] = useState<string | null>(null);
    const [selectedFile, setSelectedFile] = useState<File | null>(null);
    const fileInputRef = useRef<HTMLInputElement>(null);

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            setSelectedFile(file);
            const reader = new FileReader();
            reader.onloadend = () => {
                setPreview(reader.result as string);
            };
            reader.readAsDataURL(file);
        }
    };

    const handleUpload = () => {
        if (selectedFile) {
            // Mock upload - in production, send to backend
            alert(`Uploading: ${selectedFile.name}`);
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
                <h2>Image Upload</h2>
                <div
                    className="upload-area"
                    onClick={() => fileInputRef.current?.click()}
                >
                    {preview ? (
                        <img src={preview} alt="Preview" className="preview-image" />
                    ) : (
                        <div className="upload-placeholder">
                            <span className="upload-icon">📁</span>
                            <p>Click to select an image</p>
                        </div>
                    )}
                </div>
                <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*"
                    onChange={handleFileChange}
                    style={{ display: 'none' }}
                />
                {selectedFile && (
                    <p className="file-name">{selectedFile.name}</p>
                )}
                <button
                    className="upload-button"
                    onClick={handleUpload}
                    disabled={!selectedFile}
                >
                    Upload Image
                </button>
            </div>
        </div>
    );
}