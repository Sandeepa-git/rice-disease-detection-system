import React, { useState } from 'react';
import styled from 'styled-components';
import {
  Upload, Camera, CheckCircle, AlertCircle, HelpCircle,
  Mail, Phone, MapPin, Book, PlayCircle, FileText, MessageCircle
} from 'lucide-react';
import Navbar from '../components/Navbar';

const PageWrapper = styled.div`
  min-height: 100vh;
  background: linear-gradient(135deg, #0f172a 0%, #1e293b 50%, #0f172a 100%);
  color: white;
`;

const Hero = styled.section`
  padding: 10rem 2rem 6rem;
  text-align: center;
  position: relative;
  overflow: hidden;

  &::before {
    content: '';
    position: absolute;
    top: 0; left: 0; right: 0; bottom: 0;
    background-image: linear-gradient(rgba(255, 255, 255, 0.03) 1px, transparent 1px),
    linear-gradient(90deg, rgba(255, 255, 255, 0.03) 1px, transparent 1px);
    background-size: 50px 50px;
    opacity: 0.5;
  }

  h1 {
    font-size: 3.5rem;
    font-weight: 900;
    background: linear-gradient(135deg, #fff 0%, #10b981 100%);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    margin-bottom: 1.5rem;
    position: relative;
    z-index: 1;
  }

  p {
    font-size: 1.5rem;
    color: #94a3b8;
    max-width: 800px;
    margin: 0 auto;
    position: relative;
    z-index: 1;
    line-height: 1.6;
  }

  @media (max-width: 768px) {
    padding: 8rem 1.5rem 4rem;
    h1 { font-size: 2.5rem; }
    p { font-size: 1.2rem; }
  }
`;

const Container = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 2rem;
`;

const Section = styled.section`
  padding: 5rem 2rem;
  position: relative;

  @media (max-width: 768px) {
    padding: 3rem 1.5rem;
  }
`;

const SectionTitle = styled.h2`
  font-size: 2.5rem;
  font-weight: 800;
  text-align: center;
  margin-bottom: 1rem;
  color: #fff;

  @media (max-width: 768px) {
    font-size: 2rem;
  }
`;

const SectionSubtitle = styled.p`
  text-align: center;
  color: #94a3b8;
  font-size: 1.2rem;
  max-width: 700px;
  margin: 0 auto 4rem;
  line-height: 1.6;

  @media (max-width: 768px) {
    font-size: 1.1rem;
    margin-bottom: 3rem;
  }
`;

const StepGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 2rem;
  margin-top: 3rem;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`;

const StepCard = styled.div`
  background: rgba(255, 255, 255, 0.03);
  backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 24px;
  padding: 2.5rem;
  position: relative;
  transition: all 0.3s cubic-bezier(0.2, 0.8, 0.2, 1);

  &:hover {
    transform: translateY(-8px);
    background: rgba(255, 255, 255, 0.06);
    border-color: rgba(16, 185, 129, 0.4);
    box-shadow: 0 20px 60px -10px rgba(16, 185, 129, 0.3);
  }

  .step-number {
    position: absolute;
    top: -15px;
    left: 30px;
    width: 40px;
    height: 40px;
    background: linear-gradient(135deg, #10b981, #059669);
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    font-weight: 900;
    font-size: 1.2rem;
    box-shadow: 0 4px 12px rgba(16, 185, 129, 0.4);
  }

  h3 {
    font-size: 1.5rem;
    font-weight: 700;
    margin-bottom: 1rem;
    color: #fff;
    margin-top: 1rem;
  }

  p {
    color: #cbd5e1;
    line-height: 1.8;
    font-size: 1.05rem;
  }

  ul {
    list-style: none;
    padding: 0;
    margin-top: 1rem;

    li {
      color: #cbd5e1;
      padding: 0.5rem 0;
      padding-left: 1.5rem;
      position: relative;
      line-height: 1.6;

      &::before {
        content: '•';
        position: absolute;
        left: 0;
        color: #10b981;
        font-weight: bold;
        font-size: 1.5rem;
      }
    }
  }
`;

const IconBox = styled.div`
  width: 56px;
  height: 56px;
  background: linear-gradient(135deg, rgba(16, 185, 129, 0.2), rgba(6, 95, 70, 0.2));
  border: 1px solid rgba(16, 185, 129, 0.3);
  border-radius: 16px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #34d399;
  margin-bottom: 1.5rem;
  transition: all 0.3s ease;

  ${StepCard}:hover & {
    transform: scale(1.1) rotate(5deg);
    background: linear-gradient(135deg, rgba(16, 185, 129, 0.3), rgba(6, 95, 70, 0.3));
    color: #fff;
  }
`;

const FAQSection = styled.div`
  margin-top: 3rem;
`;

const FAQItem = styled.div`
  background: rgba(255, 255, 255, 0.03);
  backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 16px;
  margin-bottom: 1.5rem;
  overflow: hidden;
  transition: all 0.3s ease;

  &:hover {
    border-color: rgba(16, 185, 129, 0.3);
  }
`;

const FAQQuestion = styled.button`
  width: 100%;
  padding: 1.5rem 2rem;
  background: transparent;
  border: none;
  color: #fff;
  font-size: 1.2rem;
  font-weight: 600;
  text-align: left;
  cursor: pointer;
  display: flex;
  justify-content: space-between;
  align-items: center;
  transition: all 0.2s ease;

  &:hover {
    color: #10b981;
  }

  svg {
    transition: transform 0.3s ease;
    transform: ${props => props.$isOpen ? 'rotate(180deg)' : 'rotate(0)'};
  }
`;

const FAQAnswer = styled.div`
  max-height: ${props => props.$isOpen ? '500px' : '0'};
  overflow: hidden;
  transition: max-height 0.3s ease;
  padding: ${props => props.$isOpen ? '0 2rem 1.5rem' : '0 2rem'};
  color: #cbd5e1;
  line-height: 1.8;
  font-size: 1.05rem;

  ul {
    list-style: none;
    padding: 0;
    margin-top: 1rem;

    li {
      padding: 0.4rem 0;
      padding-left: 1.5rem;
      position: relative;

      &::before {
        content: '→';
        position: absolute;
        left: 0;
        color: #10b981;
      }
    }
  }
`;

const ContactGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 2rem;
  margin-top: 3rem;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`;

const ContactCard = styled.div`
  background: rgba(255, 255, 255, 0.03);
  backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 24px;
  padding: 2.5rem;
  transition: all 0.3s cubic-bezier(0.2, 0.8, 0.2, 1);

  &:hover {
    transform: translateY(-8px);
    background: rgba(255, 255, 255, 0.06);
    border-color: rgba(16, 185, 129, 0.4);
    box-shadow: 0 20px 60px -10px rgba(16, 185, 129, 0.3);
  }

  h3 {
    font-size: 1.5rem;
    font-weight: 700;
    margin-bottom: 1.5rem;
    color: #fff;
    display: flex;
    align-items: center;
    gap: 12px;
  }

  .contact-item {
    display: flex;
    align-items: flex-start;
    gap: 12px;
    margin-bottom: 1.5rem;
    color: #cbd5e1;
    line-height: 1.6;

    svg {
      color: #10b981;
      flex-shrink: 0;
      margin-top: 2px;
    }

    a {
      color: #cbd5e1;
      text-decoration: none;
      transition: color 0.2s ease;

      &:hover {
        color: #10b981;
      }
    }
  }
`;

const TipBox = styled.div`
  background: linear-gradient(135deg, rgba(16, 185, 129, 0.1), rgba(6, 95, 70, 0.1));
  border: 1px solid rgba(16, 185, 129, 0.3);
  border-radius: 16px;
  padding: 2rem;
  margin-top: 3rem;

  h3 {
    color: #10b981;
    font-size: 1.3rem;
    font-weight: 700;
    margin-bottom: 1rem;
    display: flex;
    align-items: center;
    gap: 10px;
  }

  ul {
    list-style: none;
    padding: 0;

    li {
      color: #cbd5e1;
      padding: 0.6rem 0;
      padding-left: 1.8rem;
      position: relative;
      line-height: 1.6;

      &::before {
        content: '💡';
        position: absolute;
        left: 0;
      }
    }
  }
`;

const HelpPage = () => {
  const [openFAQ, setOpenFAQ] = useState(null);

  const toggleFAQ = (index) => {
    setOpenFAQ(openFAQ === index ? null : index);
  };

  const faqs = [
    {
      question: "What image formats are supported?",
      answer: "The system supports common image formats including JPG, JPEG, and PNG. For best results, use high-quality images with good lighting and clear focus on the rice leaf."
    },
    {
      question: "How accurate is the disease detection?",
      answer: "Our AI model has been trained on thousands of rice leaf images and achieves high accuracy rates. However, results should be used as a diagnostic aid and confirmed by agricultural experts for critical decisions."
    },
    {
      question: "Can I use this system offline?",
      answer: "Currently, the web application requires an internet connection. However, we are developing a mobile app with offline capabilities, planned for release in Q2 2026."
    },
    {
      question: "What diseases can the system detect?",
      answer: "The current version can detect: Bacterial Leaf Blight, Brown Spot, Leaf Blast, and can also identify healthy rice leaves. We are continuously expanding our disease database."
    },
    {
      question: "Is my data secure and private?",
      answer: "Yes, we take data privacy seriously. Images are processed securely and are not stored on our servers without your explicit consent. All data transmission is encrypted."
    },
    {
      question: "What should I do after getting a diagnosis?",
      answer: "After receiving a diagnosis, review the treatment recommendations provided. For severe cases or confirmation, consult with local agricultural extension officers or plant pathology experts."
    },
    {
      question: "Can I use this for crops other than rice?",
      answer: "Currently, the system is specifically trained for rice diseases. However, expansion to other crops is planned for future phases (2027 roadmap)."
    },
    {
      question: "How do I get the best results?",
      answer: "For optimal results: Take clear, well-lit photos; Focus on the affected area; Avoid blurry or dark images; Capture the entire leaf when possible; Take photos in natural daylight."
    }
  ];

  return (
    <PageWrapper>
      <Navbar />

      <Hero>
        <h1>Help & User Guide</h1>
        <p>
          Everything you need to know to effectively use the Plant Doc Rice Disease Detection System
        </p>
        <p style={{ fontSize: '1rem', marginTop: '1rem', color: '#94a3b8' }}>
          A research project by Faculty of Technology & Faculty of Computing and IT, SLTC | Currently in Testing Phase
        </p>
      </Hero>

      <Section>
        <Container>
          <SectionTitle>Getting Started</SectionTitle>
          <SectionSubtitle>
            Follow these simple steps to analyze your rice leaves and get instant disease diagnosis
          </SectionSubtitle>

          <StepGrid>
            <StepCard>
              <div className="step-number">1</div>
              <IconBox><Camera size={28} /></IconBox>
              <h3>Capture Image</h3>
              <p>
                Take a clear, well-lit photo of the rice leaf showing any symptoms. Ensure the
                affected area is visible and in focus. Use natural daylight for best results.
              </p>
            </StepCard>

            <StepCard>
              <div className="step-number">2</div>
              <IconBox><Upload size={28} /></IconBox>
              <h3>Upload to System</h3>
              <p>
                Navigate to the "Disease Analysis Center" section on the homepage. Click the upload
                area or drag and drop your image. Supported formats: JPG, JPEG, PNG.
              </p>
            </StepCard>

            <StepCard>
              <div className="step-number">3</div>
              <IconBox><PlayCircle size={28} /></IconBox>
              <h3>Analyze</h3>
              <p>
                Click the "Analyze Image" button. Our AI will process the image in seconds,
                examining patterns and characteristics to identify potential diseases.
              </p>
            </StepCard>

            <StepCard>
              <div className="step-number">4</div>
              <IconBox><CheckCircle size={28} /></IconBox>
              <h3>Review Results</h3>
              <p>
                View the diagnosis results including disease name, confidence level, detailed
                description, and recommended treatment actions. Save or share results as needed.
              </p>
            </StepCard>
          </StepGrid>

          <TipBox>
            <h3><AlertCircle size={24} /> Tips for Best Results</h3>
            <ul>
              <li>Use images with resolution of at least 800x600 pixels</li>
              <li>Ensure the leaf fills most of the frame</li>
              <li>Avoid shadows, reflections, or extreme angles</li>
              <li>Clean the leaf surface if dusty or muddy</li>
              <li>Take multiple photos from different angles if unsure</li>
              <li>For best accuracy, capture symptoms at their most visible stage</li>
            </ul>
          </TipBox>
        </Container>
      </Section>

      <Section style={{ background: 'rgba(16, 185, 129, 0.05)' }}>
        <Container>
          <SectionTitle>Usage Guidelines</SectionTitle>
          <SectionSubtitle>
            Important information to ensure effective and responsible use of the system
          </SectionSubtitle>

          <StepGrid>
            <StepCard>
              <IconBox><Book size={28} /></IconBox>
              <h3>Image Quality</h3>
              <ul>
                <li>Use clear, focused images</li>
                <li>Adequate lighting is essential</li>
                <li>Avoid blurry or pixelated photos</li>
                <li>Minimum resolution: 800x600px</li>
                <li>Maximum file size: 10MB</li>
              </ul>
            </StepCard>

            <StepCard>
              <IconBox><FileText size={28} /></IconBox>
              <h3>Interpretation</h3>
              <ul>
                <li>Review confidence scores carefully</li>
                <li>Higher confidence = more reliable result</li>
                <li>Low confidence may require re-testing</li>
                <li>Consider multiple factors, not just AI</li>
                <li>Consult experts for critical decisions</li>
              </ul>
            </StepCard>

            <StepCard>
              <IconBox><AlertCircle size={28} /></IconBox>
              <h3>Limitations</h3>
              <ul>
                <li>AI is a diagnostic aid, not replacement</li>
                <li>Works best with common rice diseases</li>
                <li>May not detect rare or new diseases</li>
                <li>Environmental factors can affect results</li>
                <li>Always verify with field experts</li>
              </ul>
            </StepCard>

            <StepCard>
              <IconBox><CheckCircle size={28} /></IconBox>
              <h3>Best Practices</h3>
              <ul>
                <li>Regular monitoring of crops</li>
                <li>Early detection improves outcomes</li>
                <li>Document disease progression</li>
                <li>Share findings with local experts</li>
                <li>Follow recommended treatments</li>
              </ul>
            </StepCard>
          </StepGrid>
        </Container>
      </Section>

      <Section>
        <Container>
          <SectionTitle>Frequently Asked Questions</SectionTitle>
          <SectionSubtitle>
            Quick answers to common questions about the system
          </SectionSubtitle>

          <FAQSection>
            {faqs.map((faq, index) => (
              <FAQItem key={index}>
                <FAQQuestion
                  onClick={() => toggleFAQ(index)}
                  $isOpen={openFAQ === index}
                >
                  {faq.question}
                  <HelpCircle size={24} />
                </FAQQuestion>
                <FAQAnswer $isOpen={openFAQ === index}>
                  {faq.answer}
                </FAQAnswer>
              </FAQItem>
            ))}
          </FAQSection>
        </Container>
      </Section>

      <Section style={{ background: 'rgba(16, 185, 129, 0.05)' }}>
        <Container>
          <SectionTitle>Contact & Support</SectionTitle>
          <SectionSubtitle>
            Get in touch with us for assistance, feedback, or collaboration opportunities
          </SectionSubtitle>

          <ContactGrid>
            <ContactCard>
              <h3><MapPin size={24} /> Campus Locations</h3>
              <div className="contact-item">
                <MapPin size={20} />
                <div>
                  <strong>Residential Campus:</strong><br />
                  Sri Lanka Technology Campus (SLTC)<br />
                  Ingiriya Road, Meepe, Padukka<br />
                  Sri Lanka
                </div>
              </div>
              <div className="contact-item">
                <MapPin size={20} />
                <div>
                  <strong>City Campus:</strong><br />
                  SLTC Trace Campus<br />
                  Bay 10, Trace Expert City<br />
                  Colombo 10, Sri Lanka
                </div>
              </div>
            </ContactCard>

            <ContactCard>
              <h3><Phone size={24} /> Phone & Email</h3>
              <div className="contact-item">
                <Phone size={20} />
                <div>
                  <a href="tel:+94112100500">+94 11 2100 500</a><br />
                  <a href="tel:+94117999000">+94 11 7999 000</a>
                </div>
              </div>
              <div className="contact-item">
                <Mail size={20} />
                <div>
                  <a href="mailto:info@sltc.ac.lk">info@sltc.ac.lk</a><br />
                  <span style={{ fontSize: '0.9rem', color: '#94a3b8' }}>
                    For general inquiries and support
                  </span>
                </div>
              </div>
            </ContactCard>

            <ContactCard>
              <h3><MessageCircle size={24} /> Support Hours</h3>
              <div className="contact-item">
                <div>
                  <strong>Monday - Friday:</strong><br />
                  8:00 AM - 5:00 PM (IST)<br /><br />
                  <strong>Saturday:</strong><br />
                  9:00 AM - 1:00 PM (IST)<br /><br />
                  <strong>Sunday & Holidays:</strong><br />
                  Closed
                </div>
              </div>
            </ContactCard>
          </ContactGrid>

          <TipBox style={{ marginTop: '3rem' }}>
            <h3><Mail size={24} /> Need Technical Support?</h3>
            <p style={{ color: '#cbd5e1', lineHeight: '1.8', margin: 0 }}>
              For technical issues, bug reports, or feature requests, please email us at{' '}
              <a href="mailto:info@sltc.ac.lk" style={{ color: '#10b981', textDecoration: 'none' }}>
                info@sltc.ac.lk
              </a>{' '}
              with a detailed description of your issue. Include screenshots if possible.
              Our technical team will respond within 24-48 hours during business days.
            </p>
          </TipBox>
        </Container>
      </Section>
    </PageWrapper>
  );
};

export default HelpPage;
