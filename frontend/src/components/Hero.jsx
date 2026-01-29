import React from 'react';
import { ArrowDown } from 'lucide-react';
import styled, { keyframes } from 'styled-components';

const slideUp = keyframes`
  from { opacity: 0; transform: translateY(30px); }
  to { opacity: 1; transform: translateY(0); }
`;

const float = keyframes`
  0% { transform: translateY(0px); }
  50% { transform: translateY(-20px); }
  100% { transform: translateY(0px); }
`;

const HeroSection = styled.section`
  width: 100vw;
  max-width: 100%;
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 120px 8% 80px;
  box-sizing: border-box;
  position: relative;
  overflow: hidden;

  @media (max-width: 992px) {
    flex-direction: column;
    text-align: center;
    padding-top: 140px;
    gap: 60px;
  }
`;

const HeroContent = styled.div`
  flex: 1;
  max-width: 650px;
  z-index: 10;
  animation: ${slideUp} 1s cubic-bezier(0.2, 0.8, 0.2, 1);
`;

const Tagline = styled.div`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  background: rgba(16, 185, 129, 0.1);
  color: var(--color-primary);
  padding: 8px 16px;
  border-radius: 100px;
  font-size: 0.875rem;
  font-weight: 700;
  margin-bottom: 32px;
  border: 1px solid rgba(16, 185, 129, 0.2);
  text-transform: uppercase;
  letter-spacing: 0.05em;
`;

const HeroTitle = styled.h1`
  color: var(--color-text-main);
  font-size: 4rem;
  font-weight: 800;
  margin-bottom: 24px;
  line-height: 1.1;
  letter-spacing: -0.04em;

  span {
    background: linear-gradient(135deg, var(--color-primary) 0%, var(--color-secondary) 100%);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
  }

  @media (max-width: 1200px) {
    font-size: 3.5rem;
  }

  @media (max-width: 600px) {
    font-size: 2.75rem;
  }
`;

const HeroSubtitle = styled.p`
  font-size: 1.25rem;
  line-height: 1.7;
  color: var(--color-text-muted);
  margin-bottom: 40px;
  max-width: 90%;
  font-weight: 400;

  @media (max-width: 992px) {
    margin-left: auto;
    margin-right: auto;
  }

  @media (max-width: 600px) {
    font-size: 1.1rem;
  }
`;

const HeroActions = styled.div`
  display: flex;
  gap: 16px;
  align-items: center;

  @media (max-width: 992px) {
    justify-content: center;
  }

  @media (max-width: 600px) {
    flex-direction: column;
    width: 100%;
  }
`;

const PrimaryButton = styled.button`
  background: var(--color-primary);
  color: white;
  padding: 16px 36px;
  border-radius: 12px;
  border: none;
  font-size: 1.1rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s cubic-bezier(0.2, 0.8, 0.2, 1);
  box-shadow: 0 10px 20px -5px rgba(16, 185, 129, 0.4);

  &:hover {
    transform: translateY(-2px);
    background: var(--color-primary-hover);
    box-shadow: 0 15px 30px -5px rgba(16, 185, 129, 0.5);
  }

  &:active {
    transform: translateY(0);
  }

  @media (max-width: 600px) {
    width: 100%;
  }
`;

const SecondaryButton = styled.button`
  background: white;
  border: 1px solid var(--color-border);
  color: var(--color-text-main);
  padding: 16px 32px;
  border-radius: 12px;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 1.1rem;
  font-weight: 600;
  transition: all 0.3s ease;
  box-shadow: var(--shadow-sm);

  &:hover {
    border-color: var(--color-primary);
    color: var(--color-primary);
    background: var(--color-bg);
  }

  @media (max-width: 600px) {
    width: 100%;
    justify-content: center;
  }
`;

const HeroVisual = styled.div`
  flex: 1;
  display: flex;
  justify-content: flex-end;
  align-items: center;
  position: relative;
  height: 600px;
  perspective: 1000px;

  @media (max-width: 992px) {
    width: 100%;
    margin-top: 20px;
    justify-content: center;
    height: 400px;
  }
`;

const VisualCircle = styled.div`
  width: 500px;
  height: 500px;
  background: linear-gradient(135deg, hsla(155, 65%, 45%, 0.1), hsla(210, 85%, 55%, 0.1));
  border-radius: 50%;
  position: relative;
  backdrop-filter: blur(40px);
  border: 1px solid rgba(255, 255, 255, 0.3);
  animation: ${float} 6s ease-in-out infinite;
  display: flex;
  align-items: center;
  justify-content: center;

  &::before {
    content: '';
    position: absolute;
    width: 80%;
    height: 80%;
    border-radius: 50%;
    border: 1px solid rgba(5, 150, 105, 0.2);
    animation: ${float} 8s ease-in-out infinite reverse;
  }

  &::after {
    content: '';
    position: absolute;
    width: 60%;
    height: 60%;
    border-radius: 50%;
    background: linear-gradient(135deg, var(--color-primary), var(--color-secondary));
    opacity: 0.1;
    filter: blur(60px);
  }

  @media (max-width: 600px) {
    width: 320px;
    height: 320px;
  }
`;

const FloatingCard = styled.div`
  position: absolute;
  background: rgba(255, 255, 255, 0.9);
  padding: 16px 24px;
  border-radius: 16px;
  box-shadow: var(--shadow-lg);
  display: flex;
  align-items: center;
  gap: 12px;
  animation: ${float} 5s ease-in-out infinite;
  animation-delay: ${props => props.delay || '0s'};
  backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.6);

  span {
    font-weight: 700;
    font-size: 0.9rem;
    color: var(--color-text-main);
  }

  small {
    display: block;
    color: var(--color-text-muted);
    font-size: 0.75rem;
  }

  &.card-1 {
    top: 15%;
    left: 0;
  }

  &.card-2 {
    bottom: 20%;
    right: 5%;
    animation-delay: 1.5s;
  }
`;

const StatusDot = styled.div`
  width: 10px;
  height: 10px;
  border-radius: 50%;
  background: ${props => props.color || 'var(--color-primary)'};
  box-shadow: 0 0 10px ${props => props.color || 'var(--color-primary)'};
`;

const Hero = ({ onStart }) => {
  return (
    <HeroSection id="home">
      <HeroContent>
        <Tagline>AI-Powered Agriculture</Tagline>
        <HeroTitle>Protect Your <span>Rice Fields</span> using Intelligence</HeroTitle>
        <HeroSubtitle>
          Instantly analyze crop health with our advanced deep learning model.
          Early detection means better yields and sustainable farming.
        </HeroSubtitle>
        <HeroActions>
          <PrimaryButton onClick={onStart}>
            Analyze My Crop
          </PrimaryButton>
          <SecondaryButton onClick={() => document.getElementById('about').scrollIntoView({ behavior: 'smooth' })}>
            Learn More <ArrowDown size={18} />
          </SecondaryButton>
        </HeroActions>
      </HeroContent>

      <HeroVisual>
        <VisualCircle>
          <FloatingCard className="card-1" delay="0s">
            <StatusDot color="#10B981" />
            <div>
              <span>Healthy Crop</span>
              <small>98% Confidence</small>
            </div>
          </FloatingCard>
          <FloatingCard className="card-2" delay="1s">
            <StatusDot color="#F59E0B" />
            <div>
              <span>Analysis Ready</span>
              <small>0.4s Processing</small>
            </div>
          </FloatingCard>
        </VisualCircle>
      </HeroVisual>
    </HeroSection>
  );
};

export default Hero;
