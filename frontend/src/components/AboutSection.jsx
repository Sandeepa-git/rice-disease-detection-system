import React from 'react';
import { Database, Cpu, ShieldCheck } from 'lucide-react';
import styled from 'styled-components';

const Section = styled.section`
  padding: 8rem 2rem;
  background: radial-gradient(circle at 50% 0%, #1e293b 0%, #0f172a 100%);
  color: white;
  position: relative;
  overflow: hidden;

  /* Grid pattern overlay */
  &::before {
    content: '';
    position: absolute;
    top: 0; left: 0; right: 0; bottom: 0;
    background-image: linear-gradient(rgba(255, 255, 255, 0.03) 1px, transparent 1px),
    linear-gradient(90deg, rgba(255, 255, 255, 0.03) 1px, transparent 1px);
    background-size: 40px 40px;
    opacity: 0.5;
  }
`;

const Container = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  position: relative;
  z-index: 10;
`;

const Header = styled.div`
  text-align: center;
  margin-bottom: 3rem;

  h2 {
    font-size: 2.5rem;
    margin-bottom: 1rem;
    color: #fff;
    font-weight: 800;
    letter-spacing: -0.02em;
  }

  p {
    color: #94a3b8;
    font-size: 1.25rem;
    max-width: 600px;
    margin: 0 auto;
    font-weight: 400;
  }
`;

const IntroText = styled.div`
  max-width: 900px;
  margin: 0 auto 4rem;
  text-align: center;
  
  p {
    color: #cbd5e1;
    font-size: 1.1rem;
    line-height: 1.9;
    margin-bottom: 1.5rem;
    
    &:last-child {
      margin-bottom: 0;
    }
  }
  
  .highlight {
    color: #10b981;
    font-weight: 600;
  }
  
  .faculty-info {
    background: rgba(16, 185, 129, 0.1);
    border: 1px solid rgba(16, 185, 129, 0.2);
    border-radius: 12px;
    padding: 1.5rem;
    margin-top: 2rem;
    
    p {
      margin: 0;
      color: #e2e8f0;
      font-size: 1rem;
    }
  }
`;

const FeaturesGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
  gap: 2.5rem;
  margin-bottom: 6rem;
`;

const FeatureCard = styled.div`
  background: rgba(255, 255, 255, 0.03);
  padding: 2.5rem;
  border-radius: 24px;
  border: 1px solid rgba(255, 255, 255, 0.05);
  transition: all 0.3s ease;
  backdrop-filter: blur(10px);

  &:hover {
    transform: translateY(-8px);
    background: rgba(255, 255, 255, 0.06);
    border-color: rgba(16, 185, 129, 0.3);
    box-shadow: 0 20px 40px -5px rgba(0, 0, 0, 0.3);
  }

  h3 {
    font-size: 1.5rem;
    margin-bottom: 1rem;
    color: #fff;
    font-weight: 700;
  }

  p {
    color: #cbd5e1;
    line-height: 1.7;
    font-size: 1.05rem;
  }
`;

const IconBox = styled.div`
  width: 64px;
  height: 64px;
  background: linear-gradient(135deg, rgba(16, 185, 129, 0.2), rgba(6, 95, 70, 0.2));
  border: 1px solid rgba(16, 185, 129, 0.3);
  border-radius: 16px;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 2rem;
  color: #34d399;
  transition: transform 0.3s ease;

  ${FeatureCard}:hover & {
    transform: scale(1.1) rotate(5deg);
    background: linear-gradient(135deg, rgba(16, 185, 129, 0.3), rgba(6, 95, 70, 0.3));
    color: #fff;
  }
`;

const VersionInfo = styled.div`
  border-top: 1px solid rgba(255, 255, 255, 0.1);
  padding-top: 3rem;
  display: flex;
  justify-content: center;
  gap: 4rem;
  color: #64748b;
  font-size: 0.95rem;
  flex-wrap: wrap;
  font-family: var(--font-sans);

  span {
    display: flex;
    align-items: center;
    gap: 8px;

    &::before {
      content: '';
      width: 6px;
      height: 6px;
      background: #10b981;
      border-radius: 50%;
    }
  }

  @media (max-width: 768px) {
    flex-direction: column;
    gap: 1.5rem;
    align-items: center;
    text-align: center;
    
    span::before {
      display: none;
    }
  }
`;

const AboutSection = () => {
  return (
    <Section id="about">
      <Container>
        <Header>
          <h2>About Our Plant Disease Detection System</h2>
          <p>Version 2.0 (Testing Phase)</p>
        </Header>

        <IntroText>
          <p>
            Plant Doc is an innovative <span className="highlight">AI-powered rice disease detection system</span> developed
            as a collaborative research initiative between the Faculty of Technology and the Faculty of Computing and IT
            at Sri Lanka Technology Campus (SLTC). This cutting-edge platform leverages advanced deep learning algorithms
            to help farmers and agricultural professionals identify rice diseases quickly and accurately.
          </p>

          <p>
            Our system utilizes the <span className="highlight">EfficientNetB0 architecture</span>, a state-of-the-art
            convolutional neural network that has been meticulously trained on thousands of rice leaf images. By analyzing
            visual patterns and characteristics, Plant Doc can detect common rice diseases including Bacterial Leaf Blight,
            Brown Spot, and Leaf Blast with remarkable precision, enabling early intervention and treatment.
          </p>

          <p>
            Currently in its testing phase, Plant Doc represents a significant step forward in agricultural technology
            for Sri Lanka. Our goal is to make advanced disease detection accessible to all farmers, regardless of their
            technical expertise, contributing to improved crop yields and sustainable farming practices across the nation.
          </p>

          <div className="faculty-info">
            <p>
              <strong>A Research Project by:</strong><br />
              Faculty of Technology & Faculty of Computing and IT<br />
              Sri Lanka Technology Campus (SLTC)
            </p>
          </div>
        </IntroText>

        <FeaturesGrid>
          <FeatureCard>
            <IconBox><Cpu size={32} /></IconBox>
            <h3>Advanced AI Core</h3>
            <p>Powered by EfficientNetB0, fine-tuned on thousands of rice leaf samples for maximum accuracy and real-time performance.</p>
          </FeatureCard>

          <FeatureCard>
            <IconBox><Database size={32} /></IconBox>
            <h3>Comprehensive Dataset</h3>
            <p>Trained on a diverse dataset including Bacterial Leaf Blight, Brown Spot, Leaf Blast, to ensure we cover all common threats.</p>
          </FeatureCard>

          <FeatureCard>
            <IconBox><ShieldCheck size={32} /></IconBox>
            <h3>Secure & Private</h3>
            <p>Enterprise-grade security ensuring your agricultural data remains private and protected at all times.</p>
          </FeatureCard>
        </FeaturesGrid>

        <VersionInfo>
          <span>System Version: 2.1.0 (Testing Phase)</span>
          <span>Model: EfficientNetB0 (Optimized)</span>
          <span>Faculty of Technology & Faculty of Computing and IT</span>
          <span>Sri Lanka Technology Campus (SLTC)</span>
        </VersionInfo>
      </Container>
    </Section>
  );
};

export default AboutSection;
