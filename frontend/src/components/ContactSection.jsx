import React from 'react';
import { MapPin, Mail, Phone, Award, BookOpen, HelpCircle } from 'lucide-react';
import styled from 'styled-components';
import { Link } from 'react-router-dom';

const Section = styled.section`
  padding: 6rem 2rem 4rem;
  background-color: var(--color-bg);
  border-top: 1px solid var(--color-border);
`;

const Container = styled.div`
  max-width: 1000px;
  margin: 0 auto;
`;

const Header = styled.div`
  text-align: center;
  margin-bottom: 4rem;

  h2 {
    font-size: 2.5rem;
    color: var(--color-text-main);
    margin-bottom: 1rem;
    font-weight: 800;
  }
  
  .subtitle {
    display: inline-block;
    padding: 6px 16px;
    background: rgba(16, 185, 129, 0.1);
    color: var(--color-primary);
    border-radius: 50px;
    font-size: 0.85rem;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.05em;
    margin-bottom: 1rem;
  }
`;

const ContactWrapper = styled.div`
  max-width: 800px;
  margin: 0 auto 5rem;
`;

const UniversityCard = styled.div`
  background: linear-gradient(135deg, #1e293b, #0f172a);
  border-radius: 24px;
  padding: 3.5rem;
  color: white;
  position: relative;
  overflow: hidden;
  box-shadow: var(--shadow-xl);
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;

  &::before {
    content: '';
    position: absolute;
    top: 0; right: 0;
    width: 300px;
    height: 300px;
    background: radial-gradient(circle, rgba(16, 185, 129, 0.15), transparent 70%);
    border-radius: 50%;
    transform: translate(30%, -30%);
  }

  &::after {
    content: '';
    position: absolute;
    bottom: 0; left: 0;
    width: 250px;
    height: 250px;
    background: radial-gradient(circle, rgba(14, 165, 233, 0.1), transparent 70%);
    border-radius: 50%;
    transform: translate(-30%, 30%);
  }

  h3 {
    font-size: 2rem;
    margin-bottom: 3rem;
    color: white;
    display: flex;
    align-items: center;
    gap: 12px;
    z-index: 1;
  }

  .details-grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 2rem;
    width: 100%;
    z-index: 1;

    @media (max-width: 768px) {
      grid-template-columns: 1fr;
      gap: 2.5rem;
    }
  }

  .detail-item {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 1rem;
    
    .icon {
      width: 50px;
      height: 50px;
      background: rgba(255, 255, 255, 0.1);
      border-radius: 12px;
      display: flex;
      align-items: center;
      justify-content: center;
      color: var(--color-primary);
      margin-bottom: 0.5rem;
    }

    strong {
      display: block;
      font-size: 0.85rem;
      color: #94a3b8;
      margin-bottom: 4px;
      text-transform: uppercase;
      letter-spacing: 0.1em;
    }
    
    span {
      font-size: 1.1rem;
      line-height: 1.5;
      font-weight: 500;
    }
  }
`;

const Footer = styled.div`
  text-align: center;
  padding-top: 2rem;
  border-top: 1px solid var(--color-border);
  color: var(--color-text-muted);
  font-size: 0.9rem;
  max-width: 800px;
  margin: 0 auto;

  p {
    margin-bottom: 0.5rem;
  }

  .quick-links {
    display: flex;
    justify-content: center;
    gap: 2rem;
    margin: 1.5rem 0;
    flex-wrap: wrap;

    a {
      display: flex;
      align-items: center;
      gap: 8px;
      color: var(--color-primary);
      text-decoration: none;
      font-weight: 600;
      transition: all 0.2s ease;
      padding: 0.5rem 1rem;
      border-radius: 8px;

      &:hover {
        background: rgba(16, 185, 129, 0.1);
        transform: translateY(-2px);
      }
    }
  }
`;

const ContactSection = () => {
  return (
    <Section id="contact">
      <Container>
        <Header>
          <span className="subtitle">Get In Touch</span>
          <h2>Contact Information</h2>
        </Header>

        <ContactWrapper>
          <UniversityCard>
            <h3><Award size={36} /> Sri Lanka Technology Campus</h3>

            <div className="details-grid">
              <div className="detail-item">
                <div className="icon"><MapPin size={24} /></div>
                <div>
                  <strong>Campus Locations</strong>
                  <span>Ingiriya Road, Meepe, Padukka<br />Bay 10, Trace Expert City, Colombo 10</span>
                </div>
              </div>

              <div className="detail-item">
                <div className="icon"><Mail size={24} /></div>
                <div>
                  <strong>Email</strong>
                  <span>info@sltc.ac.lk</span>
                </div>
              </div>

              <div className="detail-item">
                <div className="icon"><Phone size={24} /></div>
                <div>
                  <strong>Phone</strong>
                  <span>+94 11 2100 500<br />+94 11 7999 000</span>
                </div>
              </div>
            </div>
          </UniversityCard>
        </ContactWrapper>

        <Footer>
          <div className="quick-links">
            <Link to="/about">
              <BookOpen size={18} />
              About Us
            </Link>
            <Link to="/help">
              <HelpCircle size={18} />
              Help & Guide
            </Link>
          </div>
          <p>© 2026 Plant Doc - Rice Disease Detection System. All rights reserved.</p>
          <p>Developed by SLTC Research Team</p>
          <p style={{ fontSize: '0.85rem', marginTop: '1rem' }}>
            Sri Lanka Technology Campus (SLTC)
          </p>
        </Footer>
      </Container>
    </Section>
  );
};

export default ContactSection;
