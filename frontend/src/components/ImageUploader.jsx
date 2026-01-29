import React, { useState, useRef } from 'react';
import { uploadAndPredict } from '../services/api';
import { UploadCloud, Image as ImageIcon, X, Loader2 } from 'lucide-react';
import styled, { keyframes } from 'styled-components';

const UploadCard = styled.div`
  background: var(--color-surface-glass);
  backdrop-filter: blur(var(--backdrop-blur));
  -webkit-backdrop-filter: blur(var(--backdrop-blur));
  border: 1px solid rgba(255, 255, 255, 0.4);
  border-radius: 24px;
  padding: 3rem;
  box-shadow: var(--shadow-xl);
  max-width: 640px;
  margin: 0 auto;
  transition: transform 0.3s var(--ease-elastic);

  &:hover {
    transform: translateY(-5px);
    box-shadow: 0 20px 40px -5px rgba(0, 0, 0, 0.1);
  }

  @media (max-width: 480px) {
    padding: 1.5rem;
  }
`;

const Header = styled.div`
  text-align: center;
  margin-bottom: 2.5rem;

  h3 {
    font-size: 1.5rem;
    font-weight: 700;
    color: var(--color-text-main);
    margin-bottom: 0.5rem;
  }

  p {
    margin: 0;
    color: var(--color-text-muted);
    font-size: 1rem;
  }
`;

const DropZone = styled.div`
  border: 2px dashed rgba(0, 0, 0, 0.1);
  border-radius: 16px;
  min-height: 280px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 0.3s ease;
  background-color: rgba(255, 255, 255, 0.3);
  position: relative;
  overflow: hidden;

  &:hover {
    border-color: var(--color-primary);
    background-color: rgba(255, 255, 255, 0.5);
    transform: scale(1.01);
  }

  &.has-preview {
    border-style: solid;
    border-color: transparent;
    padding: 0;
    background: black;
    cursor: default;
  }

  @media (max-width: 480px) {
    min-height: 220px;
  }
`;

const PlaceholderContent = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1.5rem;
  text-align: center;
  padding: 2rem;
`;

const IconCircle = styled.div`
  width: 80px;
  height: 80px;
  background: linear-gradient(135deg, rgba(16, 185, 129, 0.1), rgba(14, 165, 233, 0.1));
  color: var(--color-primary);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: transform 0.3s var(--ease-elastic);

  ${DropZone}:hover & {
    transform: scale(1.1);
    background: linear-gradient(135deg, rgba(16, 185, 129, 0.2), rgba(14, 165, 233, 0.2));
  }
`;

const TextContent = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  
  .primary-text {
    font-size: 1.1rem;
    font-weight: 600;
    color: var(--color-text-main);
  }

  .secondary-text {
    font-size: 0.9rem;
    color: var(--color-text-muted);
  }
`;

const PreviewContainer = styled.div`
  width: 100%;
  height: 100%;
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #0f172a;
`;

const PreviewImg = styled.img`
  max-height: 400px;
  max-width: 100%;
  object-fit: contain;
`;

const RemoveBtn = styled.button`
  position: absolute;
  top: 15px;
  right: 15px;
  background: rgba(0, 0, 0, 0.5);
  border: 1px solid rgba(255, 255, 255, 0.2);
  border-radius: 50%;
  width: 36px;
  height: 36px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  cursor: pointer;
  backdrop-filter: blur(4px);
  transition: all 0.2s;

  &:hover {
    background: var(--color-error);
    transform: rotate(90deg);
  }
`;

const FileInfo = styled.div`
  position: absolute;
  bottom: 15px;
  left: 50%;
  transform: translateX(-50%);
  background: rgba(0, 0, 0, 0.7);
  backdrop-filter: blur(4px);
  padding: 0.5rem 1rem;
  border-radius: 100px;
  color: #fff;
  font-size: 0.85rem;
  display: flex;
  align-items: center;
  gap: 8px;
  pointer-events: none;
  border: 1px solid rgba(255, 255, 255, 0.1);
`;

const ErrorAlert = styled.div`
  margin-top: 1.5rem;
  padding: 1rem;
  background-color: hsla(0, 70%, 95%, 0.8);
  border: 1px solid var(--color-error);
  color: var(--color-error);
  border-radius: 12px;
  display: flex;
  align-items: center;
  gap: 12px;
  font-size: 0.95rem;
  font-weight: 500;
`;

const spin = keyframes`
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
`;

const AnalyzeBtn = styled.button`
  width: 100%;
  margin-top: 2rem;
  padding: 1rem;
  background: var(--color-primary);
  color: white;
  border: none;
  border-radius: 12px;
  font-weight: 600;
  font-size: 1.1rem;
  cursor: pointer;
  transition: all 0.3s cubic-bezier(0.2, 0.8, 0.2, 1);
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  box-shadow: 0 4px 12px rgba(16, 185, 129, 0.3);

  &:disabled {
    background-color: rgba(0, 0, 0, 0.1);
    color: rgba(0, 0, 0, 0.4);
    cursor: not-allowed;
    box-shadow: none;
  }

  &:hover:not(:disabled) {
    background: var(--color-primary-hover);
    transform: translateY(-2px);
    box-shadow: 0 8px 16px rgba(16, 185, 129, 0.4);
  }

  .spinner {
    animation: ${spin} 1s linear infinite;
  }
`;

const ImageUploader = ({ onResult }) => {
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const fileInputRef = useRef(null);

  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];
    processFile(selectedFile);
  };

  const processFile = (selectedFile) => {
    if (!selectedFile) return;

    // Reset previous state
    setFile(selectedFile);
    setPreview(URL.createObjectURL(selectedFile));
    setError(null);
    onResult(null);
  };

  const handleAnalyze = async () => {
    if (!file) return;

    setLoading(true);
    setError(null);

    try {
      const data = await uploadAndPredict(file);
      console.log("API Response:", data);

      // Normalize API response
      const normalizedData = {
        prediction: data.class || data.prediction || "Unknown",
        confidence: typeof data.confidence === 'number' ? data.confidence : null,
        suggestions: Array.isArray(data.suggestions) ? data.suggestions : []
      };

      onResult(normalizedData);
    } catch (err) {
      console.error("Analysis Error:", err);
      // More professional error message
      setError(err.message === "Invalid Image Type" ? "Please upload a valid image of a rice plant leaf." : (err.message || "Failed to process image"));
    } finally {
      setLoading(false);
    }
  };

  const clearSelection = (e) => {
    e.stopPropagation();
    setFile(null);
    setPreview(null);
    setError(null);
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    e.stopPropagation();
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    const files = e.dataTransfer.files;
    if (files && files.length > 0) {
      processFile(files[0]);
    }
  };

  const triggerSelect = () => {
    fileInputRef.current.click();
  }

  return (
    <UploadCard>
      <Header>
        <h3>Upload Image</h3>
        <p>Select a clear image of the rice leaf for analysis</p>
      </Header>

      <DropZone
        className={preview ? 'has-preview' : ''}
        onDragOver={handleDragOver}
        onDrop={handleDrop}
        onClick={!preview ? triggerSelect : undefined}
      >
        <input
          type="file"
          accept="image/*"
          onChange={handleFileChange}
          style={{ display: 'none' }}
          ref={fileInputRef}
        />

        {preview ? (
          <PreviewContainer>
            <PreviewImg src={preview} alt="Selected" />
            <RemoveBtn onClick={clearSelection}>
              <X size={18} />
            </RemoveBtn>
            <FileInfo>
              <ImageIcon size={16} />
              <span>{file.name}</span>
            </FileInfo>
          </PreviewContainer>
        ) : (
          <PlaceholderContent>
            <IconCircle>
              <UploadCloud size={40} />
            </IconCircle>
            <TextContent>
              <span className="primary-text">Click to upload or drag and drop</span>
              <span className="secondary-text">SVG, PNG, JPG (max 800x800px)</span>
            </TextContent>
          </PlaceholderContent>
        )}
      </DropZone>

      {error && (
        <ErrorAlert>
          <X size={20} /> {error}
        </ErrorAlert>
      )}

      <AnalyzeBtn
        disabled={!file || loading}
        onClick={handleAnalyze}
      >
        {loading ? (
          <>
            <Loader2 size={24} className="spinner" /> Processing...
          </>
        ) : (
          "Analyze Plant Health"
        )}
      </AnalyzeBtn>
    </UploadCard>
  );
};

export default ImageUploader;
