import React from 'react';
import styled from 'styled-components';
import { Target, Users, Lightbulb, Cpu, Database, Shield, Rocket, TrendingUp } from 'lucide-react';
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

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
  gap: 2.5rem;
  margin-top: 3rem;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    gap: 2rem;
  }
`;

const Card = styled.div`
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
    margin-bottom: 1rem;
    color: #fff;
    display: flex;
    align-items: center;
    gap: 12px;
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
        content: '✓';
        position: absolute;
        left: 0;
        color: #10b981;
        font-weight: bold;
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

  ${Card}:hover & {
    transform: scale(1.1) rotate(5deg);
    background: linear-gradient(135deg, rgba(16, 185, 129, 0.3), rgba(6, 95, 70, 0.3));
    color: #fff;
  }
`;

const TimelineSection = styled.div`
  margin-top: 3rem;
`;

const TimelineItem = styled.div`
  display: grid;
  grid-template-columns: 1fr 3fr;
  gap: 2rem;
  margin-bottom: 2.5rem;
  padding-bottom: 2.5rem;
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);

  &:last-child {
    border-bottom: none;
  }

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    gap: 1rem;
  }
`;

const TimelinePhase = styled.div`
  h4 {
    font-size: 1.3rem;
    font-weight: 700;
    color: #10b981;
    margin-bottom: 0.5rem;
  }

  .status {
    display: inline-block;
    padding: 4px 12px;
    background: rgba(16, 185, 129, 0.2);
    border: 1px solid rgba(16, 185, 129, 0.3);
    border-radius: 20px;
    font-size: 0.85rem;
    color: #34d399;
    font-weight: 600;
  }
`;

const TimelineContent = styled.div`
  p {
    color: #cbd5e1;
    line-height: 1.8;
    margin-bottom: 1rem;
  }

  ul {
    list-style: none;
    padding: 0;

    li {
      color: #94a3b8;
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

const AboutPage = () => {
  return (
    <PageWrapper>
      <Navbar />

      <Hero>
        <h1>About Plant Doc</h1>
        <p>
          A collaborative research project by the Faculty of Technology and Faculty of Computing and IT at Sri Lanka Technology Campus (SLTC).
          Empowering farmers with AI-driven rice disease detection for healthier crops and sustainable farming practices.
        </p>
        <p style={{ fontSize: '1.1rem', marginTop: '1rem', color: '#10b981', fontWeight: '600' }}>
          Currently in Testing Phase
        </p>
      </Hero>

      <Section>
        <Container>
          <SectionTitle>Our Purpose</SectionTitle>
          <SectionSubtitle>
            Revolutionizing rice cultivation through advanced artificial intelligence and deep learning technology
          </SectionSubtitle>

          <Grid>
            <Card>
              <IconBox><Target size={28} /></IconBox>
              <h3>Mission</h3>
              <p>
                To provide accessible, accurate, and instant rice disease detection tools that help farmers
                identify and treat crop diseases early, reducing yield loss and promoting sustainable agriculture.
              </p>
            </Card>

            <Card>
              <IconBox><Lightbulb size={28} /></IconBox>
              <h3>Vision</h3>
              <p>
                To become the leading AI-powered agricultural diagnostic platform in Sri Lanka and beyond,
                supporting food security through innovative technology and research-driven solutions.
              </p>
            </Card>

            <Card>
              <IconBox><Shield size={28} /></IconBox>
              <h3>Values</h3>
              <ul>
                <li>Accuracy and reliability in disease detection</li>
                <li>Accessibility for all farmers</li>
                <li>Continuous innovation and improvement</li>
                <li>Data privacy and security</li>
                <li>Sustainable agricultural practices</li>
              </ul>
            </Card>
          </Grid>
        </Container>
      </Section>

      <Section style={{ background: 'rgba(16, 185, 129, 0.05)' }}>
        <Container>
          <SectionTitle>Target Users</SectionTitle>
          <SectionSubtitle>
            Designed for everyone involved in rice cultivation and agricultural research
          </SectionSubtitle>

          <Grid>
            <Card>
              <IconBox><Users size={28} /></IconBox>
              <h3>Rice Farmers</h3>
              <p>
                Small-scale and commercial rice farmers who need quick, reliable disease identification
                to protect their crops and maximize yields. No technical expertise required.
              </p>
            </Card>

            <Card>
              <IconBox><Users size={28} /></IconBox>
              <h3>Agricultural Extension Officers</h3>
              <p>
                Field officers and advisors who provide guidance to farmers, using our tool as a
                diagnostic aid to deliver better recommendations and support.
              </p>
            </Card>

            <Card>
              <IconBox><Users size={28} /></IconBox>
              <h3>Agricultural Researchers</h3>
              <p>
                Scientists and students studying plant pathology, crop science, and agricultural
                technology who need accurate data for research and development.
              </p>
            </Card>

            <Card>
              <IconBox><Users size={28} /></IconBox>
              <h3>Agricultural Institutions</h3>
              <p>
                Universities, research centers, and agricultural departments seeking to integrate
                modern AI tools into their educational and research programs.
              </p>
            </Card>
          </Grid>
        </Container>
      </Section>

      <Section>
        <Container>
          <SectionTitle>Key Features</SectionTitle>
          <SectionSubtitle>
            Powered by cutting-edge technology for accurate and reliable results
          </SectionSubtitle>

          <Grid>
            <Card>
              <IconBox><Cpu size={28} /></IconBox>
              <h3>AI-Powered Detection</h3>
              <p>
                Built on EfficientNetB0 deep learning architecture, trained on thousands of rice
                leaf images to identify diseases with high accuracy in real-time.
              </p>
            </Card>

            <Card>
              <IconBox><Database size={28} /></IconBox>
              <h3>Comprehensive Disease Database</h3>
              <p>
                Detects major rice diseases including Bacterial Leaf Blight, Brown Spot, Leaf Blast,
                and identifies healthy leaves with detailed treatment recommendations.
              </p>
            </Card>

            <Card>
              <IconBox><Shield size={28} /></IconBox>
              <h3>Secure & Private</h3>
              <p>
                Enterprise-grade security ensures your agricultural data and images remain private
                and protected. No data is stored without your consent.
              </p>
            </Card>
          </Grid>
        </Container>
      </Section>

      <Section style={{ background: 'rgba(16, 185, 129, 0.05)' }}>
        <Container>
          <SectionTitle>Future Development Plans</SectionTitle>
          <SectionSubtitle>
            Our roadmap for continuous improvement and innovation
          </SectionSubtitle>

          <TimelineSection>
            <TimelineItem>
              <TimelinePhase>
                <h4>Phase 1: Current</h4>
                <span className="status">Testing Phase</span>
              </TimelinePhase>
              <TimelineContent>
                <p>Core disease detection system with web-based interface - Currently in Testing</p>
                <ul>
                  <li>Detection of 4 major rice diseases</li>
                  <li>Real-time image analysis</li>
                  <li>Treatment recommendations</li>
                  <li>Responsive web application</li>
                  <li>Research project by Faculty of Technology & Faculty of Computing and IT</li>
                </ul>
              </TimelineContent>
            </TimelineItem>

            <TimelineItem>
              <TimelinePhase>
                <h4>Phase 2: Q2 2026</h4>
                <span className="status">Planned</span>
              </TimelinePhase>
              <TimelineContent>
                <p>Mobile application and expanded disease coverage</p>
                <ul>
                  <li>Native iOS and Android applications</li>
                  <li>Offline detection capabilities</li>
                  <li>Detection of 10+ rice diseases</li>
                  <li>Multi-language support (Sinhala, Tamil, English)</li>
                  <li>Disease severity assessment</li>
                </ul>
              </TimelineContent>
            </TimelineItem>

            <TimelineItem>
              <TimelinePhase>
                <h4>Phase 3: Q4 2026</h4>
                <span className="status">Planned</span>
              </TimelinePhase>
              <TimelineContent>
                <p>Advanced features and farmer support system</p>
                <ul>
                  <li>Disease outbreak prediction and alerts</li>
                  <li>Weather-based risk assessment</li>
                  <li>Personalized farming recommendations</li>
                  <li>Community forum for farmers</li>
                  <li>Integration with agricultural supply chains</li>
                </ul>
              </TimelineContent>
            </TimelineItem>

            <TimelineItem>
              <TimelinePhase>
                <h4>Phase 4: 2027</h4>
                <span className="status">Vision</span>
              </TimelinePhase>
              <TimelineContent>
                <p>Comprehensive agricultural ecosystem platform</p>
                <ul>
                  <li>Expansion to other crops (vegetables, fruits)</li>
                  <li>Soil health analysis</li>
                  <li>Crop yield prediction</li>
                  <li>IoT sensor integration</li>
                  <li>Marketplace for agricultural products</li>
                  <li>AI-powered farming assistant chatbot</li>
                </ul>
              </TimelineContent>
            </TimelineItem>
          </TimelineSection>
        </Container>
      </Section>

      <Section>
        <Container>
          <SectionTitle>Technology Stack</SectionTitle>
          <SectionSubtitle>
            Built with modern, reliable, and scalable technologies
          </SectionSubtitle>

          <Grid>
            <Card>
              <h3><Rocket size={24} /> Frontend</h3>
              <ul>
                <li>React.js for dynamic user interface</li>
                <li>Styled Components for modern styling</li>
                <li>Responsive design for all devices</li>
                <li>Optimized performance and accessibility</li>
              </ul>
            </Card>

            <Card>
              <h3><Database size={24} /> Backend</h3>
              <ul>
                <li>Python Flask for API services</li>
                <li>TensorFlow/Keras for deep learning</li>
                <li>EfficientNetB0 model architecture</li>
                <li>RESTful API design</li>
              </ul>
            </Card>

            <Card>
              <h3><TrendingUp size={24} /> AI/ML</h3>
              <ul>
                <li>Deep Convolutional Neural Networks</li>
                <li>Transfer learning techniques</li>
                <li>Data augmentation for robustness</li>
                <li>Continuous model improvement</li>
              </ul>
            </Card>
          </Grid>
        </Container>
      </Section>
    </PageWrapper>
  );
};

export default AboutPage;
