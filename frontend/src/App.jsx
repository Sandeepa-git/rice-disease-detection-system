import React, { useState } from 'react';
import styled from 'styled-components';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import AboutSection from './components/AboutSection';
import ContributorsSection from './components/ContributorsSection';
import ContactSection from './components/ContactSection';
import ImageUploader from './components/ImageUploader';
import DiagnosisResult from './components/DiagnosisResult';
import GlobalStyles from './GlobalStyles'; // We'll keep it but it might be empty
import AboutPage from './pages/AboutPage';
import HelpPage from './pages/HelpPage';

const AnalysisSection = styled.section`
  padding: 8rem 2rem;
  min-height: 80vh;
  position: relative;
  display: flex;
  flex-direction: column;
  justify-content: center;

  @media (max-width: 768px) {
    padding: 6rem 1.5rem;
  }
`;

const SectionContainer = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  width: 100%;
`;

const SectionHeader = styled.div`
  text-align: center;
  margin-bottom: 3rem;
  
  h2 {
    font-size: 3rem;
    background: linear-gradient(135deg, var(--color-text-main) 0%, var(--color-primary) 100%);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    margin-bottom: 1rem;
    letter-spacing: -0.03em;
  }

  p {
    color: var(--color-text-muted);
    font-size: 1.25rem;
    max-width: 600px;
    margin: 0 auto;
    font-weight: 400;
  }

  @media (max-width: 768px) {
    h2 { font-size: 2.25rem; }
    p { font-size: 1.125rem; }
  }
`;

const AnalyzerWrapper = styled.div`
  max-width: 900px;
  margin: 0 auto;
  position: relative;
  z-index: 10;
  
  /* Glass Card Effect */
  background: var(--color-surface-glass);
  backdrop-filter: blur(var(--backdrop-blur));
  -webkit-backdrop-filter: blur(var(--backdrop-blur));
  border: 1px solid rgba(255, 255, 255, 0.4);
  box-shadow: var(--shadow-xl);
  border-radius: 24px;
  padding: 40px;
  
  @media (max-width: 768px) {
    padding: 24px;
    border-radius: 16px;
  }
`;

const LandingPage = () => {
  const [result, setResult] = useState(null);

  const handleRetry = () => {
    setResult(null);
    document.getElementById('analyze').scrollIntoView({ behavior: 'smooth' });
  };

  const scrollToAnalyze = () => {
    document.getElementById('analyze').scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <Navbar />
      <Hero onStart={scrollToAnalyze} />
      <AnalysisSection id="analyze">
        <SectionContainer>
          <SectionHeader>
            <h2>Disease Analysis Center</h2>
            <p>Upload a clear image of a rice leaf. Our AI will analyze patterns to identify potential diseases with high accuracy.</p>
          </SectionHeader>
          <AnalyzerWrapper>
            {!result ? (
              <ImageUploader onResult={setResult} />
            ) : (
              <DiagnosisResult result={result} onRetry={handleRetry} />
            )}
          </AnalyzerWrapper>
        </SectionContainer>
      </AnalysisSection>
      <AboutSection />
      <ContributorsSection />
      <ContactSection />
    </>
  );
};

function App() {
  return (
    <ThemeProvider>
      <Router>
        <GlobalStyles />
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/help" element={<HelpPage />} />
        </Routes>
      </Router>
    </ThemeProvider>
  );
}

export default App;
