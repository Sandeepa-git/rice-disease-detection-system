import React from 'react';
import { CheckCircle, AlertTriangle, Activity, RefreshCw, Pill, Leaf } from 'lucide-react';
import diseaseData from '../data/diseaseInfo';
import styled, { keyframes } from 'styled-components';

const slideIn = keyframes`
  from { opacity: 0; transform: translateY(20px); }
  to { opacity: 1; transform: translateY(0); }
`;

const Container = styled.div`
  max-width: 900px;
  margin: 0 auto;
  animation: ${slideIn} 0.6s cubic-bezier(0.2, 0.8, 0.2, 1);
`;

const Header = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 2rem;

  h2 {
    font-size: 1.75rem;
    color: var(--color-text-main);
    font-weight: 800;
    letter-spacing: -0.02em;
    margin: 0;
  }

  @media (max-width: 640px) {
    flex-direction: column;
    align-items: flex-start;
    gap: 1rem;
  }
`;

const RetryBtn = styled.button`
  display: flex;
  align-items: center;
  gap: 8px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s;
  background: white;
  border: 1px solid var(--color-border);
  padding: 8px 16px;
  border-radius: 8px;
  color: var(--color-text-main);
  box-shadow: var(--shadow-sm);

  &:hover {
    background-color: var(--color-bg);
    border-color: var(--color-primary);
    transform: translateY(-1px);
    box-shadow: var(--shadow-md);
    color: var(--color-primary);
  }

  @media (max-width: 640px) {
    width: 100%;
    justify-content: center;
  }
`;

const ReportCard = styled.div`
  background: rgba(255, 255, 255, 0.95);
  backdrop-filter: blur(20px);
  border-radius: 24px;
  box-shadow: var(--shadow-xl);
  padding: 3rem;
  border: 1px solid rgba(255, 255, 255, 0.6);

  @media (max-width: 640px) {
    padding: 1.5rem;
  }
`;

const PrimarySection = styled.div`
  display: grid;
  grid-template-columns: auto 1fr auto;
  gap: 2rem;
  padding-bottom: 2.5rem;
  border-bottom: 1px solid var(--color-border);
  margin-bottom: 2.5rem;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    text-align: center;
    justify-items: center;
  }
`;

const IconWrapper = styled.div`
  width: 80px;
  height: 80px;
  border-radius: 20px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 2rem;
  background: ${props => props.bg};
  color: ${props => props.color};
  box-shadow: 0 10px 20px -5px ${props => props.shadow};
`;

const DiagnosisInfo = styled.div`
  .label {
    text-transform: uppercase;
    font-size: 0.85rem;
    color: var(--color-text-muted);
    font-weight: 700;
    letter-spacing: 0.05em;
    margin-bottom: 0.5rem;
    display: block;
  }

  h3 {
    font-size: 2rem;
    color: var(--color-text-main);
    margin: 0 0 1rem;
    line-height: 1.2;
  }

  p {
    color: var(--color-text-muted);
    font-size: 1.1rem;
    line-height: 1.6;
    margin: 0;
  }
`;

const ConfidenceRing = styled.div`
  position: relative;
  width: 100px;
  height: 100px;
  display: flex;
  align-items: center;
  justify-content: center;
  
  svg {
    transform: rotate(-90deg);
    width: 100%;
    height: 100%;
  }
  
  circle {
    fill: none;
    stroke-width: 8;
    stroke-linecap: round;
  }
  
  .bg {
    stroke: var(--color-border);
  }
  
  .progress {
    stroke: ${props => props.color};
    stroke-dasharray: 251.2;
    stroke-dashoffset: ${props => 251.2 - (251.2 * props.percent) / 100};
    transition: stroke-dashoffset 1s ease-out;
  }

  .value {
    position: absolute;
    display: flex;
    flex-direction: column;
    align-items: center;
    line-height: 1;
    
    strong {
      font-size: 1.5rem;
      font-weight: 800;
      color: var(--color-text-main);
    }
    
    span {
      font-size: 0.7rem;
      color: var(--color-text-muted);
      margin-top: 2px;
      font-weight: 600;
    }
  }
`;

const SectionTitle = styled.h4`
  font-size: 1.1rem;
  color: var(--color-text-main);
  margin: 0 0 1.5rem;
  display: flex;
  align-items: center;
  gap: 8px;
`;

const SuggestionsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
  gap: 1.5rem;
  margin-bottom: 3rem;
`;

const SuggestionCard = styled.div`
  background-color: var(--color-bg);
  padding: 1.25rem;
  border-radius: 12px;
  border: 1px solid var(--color-border);
  transition: transform 0.2s;

  &:hover {
    transform: translateY(-2px);
    border-color: rgba(0,0,0,0.1);
  }

  .header {
    display: flex;
    justify-content: space-between;
    margin-bottom: 0.75rem;
    font-size: 0.95rem;
    font-weight: 600;
    color: var(--color-text-main);
  }

  .bar-bg {
    height: 8px;
    background-color: rgba(0,0,0,0.05);
    border-radius: 4px;
    overflow: hidden;
  }

  .bar-fill {
    height: 100%;
    background: linear-gradient(90deg, var(--color-text-muted), var(--color-text-light));
    border-radius: 4px;
  }
`;

const TreatmentSection = styled.div`
  background: linear-gradient(to bottom right, rgba(16, 185, 129, 0.05), rgba(14, 165, 233, 0.05));
  border-radius: 16px;
  padding: 2rem;
  border: 1px solid rgba(16, 185, 129, 0.1);
`;

const TreatmentList = styled.ul`
  list-style: none;
  padding: 0;
  margin: 0;
  display: grid;
  gap: 1rem;

  li {
    display: flex;
    align-items: flex-start;
    gap: 12px;
    padding: 1rem;
    background: white;
    border-radius: 10px;
    box-shadow: var(--shadow-sm);
    color: var(--color-text-main);
    font-size: 1rem;
    line-height: 1.5;

    svg {
      color: var(--color-primary);
      flex-shrink: 0;
      margin-top: 2px;
    }
  }
`;

const DiagnosisResult = ({ result, onRetry }) => {
  const prediction = result?.prediction || "Unknown";
  const confidence = result?.confidence ?? 0;
  const suggestions = Array.isArray(result?.suggestions) ? result.suggestions : [];

  const isHealthy = prediction.toLowerCase().includes('healthy');
  const confidencePercent = Math.round(confidence * 100);

  // Dynamic styling based on health
  const themeColor = isHealthy ? 'var(--color-primary)' : 'var(--color-warning)';
  const themeBg = isHealthy ? 'rgba(16, 185, 129, 0.1)' : 'rgba(245, 158, 11, 0.1)';
  const themeShadow = isHealthy ? 'rgba(16, 185, 129, 0.4)' : 'rgba(245, 158, 11, 0.4)';
  const StatusIcon = isHealthy ? Leaf : AlertTriangle;

  const info = diseaseData[prediction] || {
    description: "No specific data available for this condition.",
    treatments: ["Consult an agricultural expert for specific advice."]
  };

  return (
    <Container>
      <Header>
        <h2>Analysis Report</h2>
        <RetryBtn onClick={onRetry}>
          <RefreshCw size={18} /> New Analysis
        </RetryBtn>
      </Header>

      <ReportCard>
        <PrimarySection>
          <IconWrapper bg={themeBg} color={themeColor} shadow={themeShadow}>
            <StatusIcon size={40} />
          </IconWrapper>
          <DiagnosisInfo>
            <span className="label">Primary Diagnosis</span>
            <h3>{prediction}</h3>
            <p>{info.description}</p>
          </DiagnosisInfo>
          <ConfidenceRing percent={confidencePercent} color={themeColor}>
            <svg viewBox="0 0 100 100">
              <circle className="bg" cx="50" cy="50" r="40" />
              <circle className="progress" cx="50" cy="50" r="40" />
            </svg>
            <div className="value">
              <strong>{confidencePercent}%</strong>
              <span>Confidence</span>
            </div>
          </ConfidenceRing>
        </PrimarySection>

        {suggestions.length > 0 && (
          <div style={{ marginBottom: '2.5rem' }}>
            <SectionTitle><Activity size={20} /> Other Potential Matches</SectionTitle>
            <SuggestionsGrid>
              {suggestions.map((sug, idx) => (
                <SuggestionCard key={idx}>
                  <div className="header">
                    <span>{sug.class || sug.prediction || "Unknown"}</span>
                    <span>{((sug.confidence || 0) * 100).toFixed(1)}%</span>
                  </div>
                  <div className="bar-bg">
                    <div
                      className="bar-fill"
                      style={{ width: `${(sug.confidence || 0) * 100}%` }}
                    ></div>
                  </div>
                </SuggestionCard>
              ))}
            </SuggestionsGrid>
          </div>
        )}

        <TreatmentSection>
          <SectionTitle>
            {!isHealthy ? <Pill size={20} /> : <CheckCircle size={20} />}
            {!isHealthy ? "Recommended Actions" : "Maintenance Tips"}
          </SectionTitle>
          <TreatmentList>
            {info.treatments && info.treatments.map((treatment, index) => (
              <li key={index}>
                <CheckCircle size={18} />
                <span>{treatment}</span>
              </li>
            ))}
            {(!info.treatments || info.treatments.length === 0) && (
              <li><span>No specific actions found. Consult a local expert.</span></li>
            )}
          </TreatmentList>
        </TreatmentSection>
      </ReportCard>
    </Container>
  );
};

export default DiagnosisResult;
