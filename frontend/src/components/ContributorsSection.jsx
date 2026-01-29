import React from 'react';
import { Linkedin } from 'lucide-react';
import styled from 'styled-components';

const Section = styled.section`
  padding: 6rem 2rem;
  background-color: var(--color-bg);
  position: relative;
`;

const Container = styled.div`
  max-width: 1200px;
  margin: 0 auto;
`;

const Header = styled.div`
  text-align: center;
  margin-bottom: 5rem;

  h2 {
    font-size: 2.5rem;
    color: var(--color-text-main);
    margin-bottom: 1rem;
    font-weight: 800;
  }
  
  .subtitle {
    display: inline-block;
    padding: 6px 16px;
    background: rgba(14, 165, 233, 0.1);
    color: var(--color-secondary);
    border-radius: 50px;
    font-size: 0.85rem;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.05em;
    margin-bottom: 1rem;
  }

  p {
    color: var(--color-text-muted);
    font-size: 1.1rem;
    max-width: 600px;
    margin: 0 auto;
  }
`;

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 2rem;
`;

const ContributorCard = styled.div`
  background: var(--color-surface);
  border-radius: 20px;
  padding: 2rem;
  box-shadow: var(--shadow-md);
  transition: all 0.3s cubic-bezier(0.2, 0.8, 0.2, 1);
  border: 1px solid var(--color-border);
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;

  &:hover {
    transform: translateY(-8px);
    box-shadow: var(--shadow-xl);
    border-color: var(--color-secondary);
  }

  .avatar-wrapper {
    position: relative;
    margin-bottom: 1.5rem;
  }

  .avatar {
    width: 100px;
    height: 100px;
    border-radius: 50%;
    background: linear-gradient(135deg, #e0f2fe, #f0f9ff);
    display: flex;
    align-items: center;
    justify-content: center;
    color: var(--color-secondary);
    font-size: 2.5rem;
    font-weight: 700;
    border: 4px solid white;
    box-shadow: var(--shadow-md);
  }

  .status-dot {
    position: absolute;
    bottom: 5px;
    right: 5px;
    width: 20px;
    height: 20px;
    background: #10b981;
    border: 3px solid white;
    border-radius: 50%;
  }

  h3 {
    font-size: 1.25rem;
    color: var(--color-text-main);
    margin: 0 0 0.5rem;
    font-weight: 700;
  }

  .role {
    color: var(--color-primary);
    font-size: 0.9rem;
    font-weight: 600;
    margin-bottom: 1.5rem;
    display: block;
    text-transform: uppercase;
    letter-spacing: 0.05em;
  }

  .links {
    display: flex;
    gap: 16px;
    margin-top: auto;
    
    a {
      width: 40px;
      height: 40px;
      border-radius: 50%;
      background: #f8fafc;
      display: flex;
      align-items: center;
      justify-content: center;
      color: var(--color-text-muted);
      transition: all 0.2s;
      border: 1px solid var(--color-border);

      &:hover {
        background: var(--color-secondary);
        color: white;
        border-color: var(--color-secondary);
        transform: translateY(-2px);
      }
    }
  }
`;

const ContributorsSection = () => {
  const contributors = [
    {
      name: "Dr. R. M. S. M. B. Rathnayaka",
      role: "Senior Lecturer (Agricultural Technology)",
      subtitle: "Lead - SAERC, Faculty of Technology",
      initials: "RR",
      linkedin: "#"
    },
    {
      name: "Chameera De Silva",
      role: "Head / Data Science",
      subtitle: "Development Advisor, Faculty of Computing and IT",
      initials: "CD",
      linkedin: "#"
    },
    {
      name: "Prabath Samarasinghe",
      role: "Lecturer / Software Engineering",
      subtitle: "Faculty Marketing Coordinator, Technical Consultant",
      initials: "PS",
      linkedin: "https://www.linkedin.com/in/yprabath/"
    },
    {
      name: "Hiruni Athukorala",
      role: "Research Assistant",
      subtitle: "Principle Investigator / Plant Doc, Faculty of Technology",
      initials: "HA",
      linkedin: "#"
    },
    {
      name: "A.G.S.V Wimalasiri",
      role: "Undergraduate",
      subtitle: "BSc (Honours) in Cloud Computing, Faculty of Computing and IT",
      initials: "SW",
      linkedin: "https://www.linkedin.com/in/sandeepa-wimalasiri/"
    },
    {
      name: "W.A.E.M Wijayarathna",
      role: "Undergraduate",
      subtitle: "BSc (Honours) in Cloud Computing, Faculty of Computing and IT",
      initials: "WW",
      linkedin: "#"
    }
  ];

  return (
    <Section id="team">
      <Container>
        <Header>
          <span className="subtitle">Our Team</span>
          <h2>Meet the Experts</h2>
          <p>The dedicated team of researchers and developers behind the Rice Disease Identification System.</p>
        </Header>

        <Grid>
          {contributors.map((person, index) => (
            <ContributorCard key={index}>
              <div className="avatar-wrapper">
                <div className="avatar">{person.initials}</div>
                <div className="status-dot" />
              </div>
              <h3>{person.name}</h3>
              <span className="role">{person.role}</span>
              {person.subtitle && (
                <p style={{
                  color: 'var(--color-text-muted)',
                  fontSize: '0.85rem',
                  marginBottom: '1.5rem',
                  lineHeight: '1.5'
                }}>
                  {person.subtitle}
                </p>
              )}
              <div className="links">
                {person.linkedin && person.linkedin !== "#" && (
                  <a href={person.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
                    <Linkedin size={18} />
                  </a>
                )}
              </div>
            </ContributorCard>
          ))}
        </Grid>
      </Container>
    </Section>
  );
};

export default ContributorsSection;
