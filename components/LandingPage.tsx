
import React from 'react';
import { Shield, Activity, Users, Database, Mail, Phone, MapPin, CheckCircle } from 'lucide-react';
import styled from 'styled-components';
import ThemeSwitch from './ThemeSwitch';

interface LandingPageProps {
  onNavigate: (page: string) => void;
  isDarkMode: boolean;
  toggleTheme: () => void;
}

const LandingPage: React.FC<LandingPageProps> = ({ onNavigate, isDarkMode, toggleTheme }) => {
  
  const plans = [
    {
      title: "For Patients",
      price: "Free",
      period: "/forever",
      features: ["No hidden costs", "Access personal records", "100% Privacy guaranteed", "Health Timeline"],
      highlight: false
    },
    {
      title: "Practitioners",
      price: "₹99",
      period: "/mo",
      features: ["Unlimited Records", "Priority AI Mapping", "Advanced Analytics", "Consent Tools"],
      highlight: true
    },
    {
      title: "Clinics",
      price: "₹499",
      period: "/mo",
      features: ["Up to 10 Users", "Clinic Dashboard", "Role-based Access", "Bulk Import/Export"],
      highlight: false
    },
    {
      title: "Research",
      price: "₹999",
      period: "/mo",
      features: ["De-identified Datasets", "Case Study Generator", "API Access (Ent.)", "Global Trends"],
      highlight: false
    }
  ];

  return (
    <div className="min-h-screen font-sans text-[var(--text-main)] bg-[var(--bg-primary)] transition-colors duration-300">
      
      {/* Navbar */}
      <nav className="w-full px-8 py-4 flex justify-between items-center sticky top-0 z-50 bg-[var(--bg-secondary)]/90 backdrop-blur-md shadow-sm border-b border-[var(--border-color)]">
        <div className="text-2xl font-bold flex items-center gap-2 text-[var(--accent-deep)]">
          <Activity size={28} />
          Samhita Fusion
        </div>
        <div className="flex items-center gap-6">
          <div className="hidden md:flex gap-6 text-sm font-medium text-[var(--text-muted)]">
            <button onClick={() => onNavigate('about')} className="hover:text-[var(--accent-deep)] transition-colors">About</button>
            <a href="#features" className="hover:text-[var(--accent-deep)] transition-colors">Features</a>
            <a href="#pricing" className="hover:text-[var(--accent-deep)] transition-colors">Plans</a>
            <button onClick={() => onNavigate('contact')} className="hover:text-[var(--accent-deep)] transition-colors">Contact</button>
          </div>
          <ThemeSwitch isDarkMode={isDarkMode} toggleTheme={toggleTheme} />
        </div>
      </nav>

      {/* Hero Section */}
      <header className="relative pt-20 pb-32 px-8 flex flex-col items-center text-center overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full z-0 opacity-10 pointer-events-none">
           <svg viewBox="0 0 100 100" className="w-full h-full fill-[var(--accent-primary)]"><circle cx="0" cy="0" r="40" /></svg>
           <svg viewBox="0 0 100 100" className="w-full h-full fill-[var(--accent-secondary)] absolute top-0 right-0"><circle cx="100" cy="100" r="50" /></svg>
        </div>

        <h1 className="text-5xl md:text-6xl font-bold mb-6 z-10 max-w-4xl leading-tight text-[var(--accent-deep)]">
          Integrative Health Data Network
        </h1>
        <p className="text-xl md:text-2xl mb-12 max-w-2xl z-10 text-[var(--text-muted)]">
          Fusing Allopathy, Homeopathy, and Traditional Medicine with AI-powered WHO standardization.
        </p>

        {/* Animated Cards for Login/Register */}
        <StyledWrapper className="z-10">
          <div className="cards-container">
            <div 
              className="card login-card" 
              onClick={() => onNavigate('login')}
              style={{ backgroundColor: 'var(--accent-primary)' }}
            >
              <p className="tip">Login</p>
              <p className="second-text">Access Portal</p>
            </div>
            <div 
              className="card register-card" 
              onClick={() => onNavigate('login')}
              style={{ backgroundColor: 'var(--accent-warm)', color: '#555' }}
            >
              <p className="tip">Register</p>
              <p className="second-text">Join Network</p>
            </div>
          </div>
        </StyledWrapper>
      </header>

      {/* Features / Abstract */}
      <section id="features" className="py-20 px-8 bg-[var(--bg-secondary)]">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row gap-12 items-center">
            <div className="md:w-1/2">
              <h2 className="text-3xl font-bold mb-6 text-[var(--accent-primary)]">Why Samhita Fusion?</h2>
              <p className="text-lg leading-relaxed text-[var(--text-muted)] mb-6">
                SamhitaFusion is a pioneering digital platform uniting practitioners and researchers across allopathy, homeopathy, and traditional medical systems. The project addresses a critical need for integrative, evidence-driven health data by providing a secure, user-friendly interface where healthcare providers can upload real-world clinical data in their native terms.
              </p>
              <p className="text-lg leading-relaxed text-[var(--text-muted)]">
                Through an advanced standardization engine, these diverse records are mapped to WHO Traditional Medicine (TM) codes, creating a unified, research-ready data repository.
              </p>
            </div>
            <div className="md:w-1/2 grid grid-cols-2 gap-4">
              <div className="p-6 rounded-xl text-center bg-[var(--bg-tertiary)] border border-[var(--border-color)]">
                <Shield className="w-10 h-10 mx-auto mb-4 text-[var(--accent-primary)]" />
                <h3 className="font-bold text-[var(--text-main)]">Secure Data</h3>
              </div>
              <div className="p-6 rounded-xl text-center bg-[var(--bg-tertiary)] border border-[var(--border-color)]">
                <Database className="w-10 h-10 mx-auto mb-4 text-[var(--accent-secondary)]" />
                <h3 className="font-bold text-[var(--text-main)]">WHO Mapping</h3>
              </div>
              <div className="p-6 rounded-xl text-center bg-[var(--bg-tertiary)] border border-[var(--border-color)]">
                <Users className="w-10 h-10 mx-auto mb-4 text-[var(--accent-warm)]" />
                <h3 className="font-bold text-[var(--text-main)]">Community</h3>
              </div>
              <div className="p-6 rounded-xl text-center bg-[var(--bg-tertiary)] border border-[var(--border-color)]">
                <Activity className="w-10 h-10 mx-auto mb-4 text-[var(--accent-deep)]" />
                <h3 className="font-bold text-[var(--text-main)]">Analytics</h3>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Subscription Structure */}
      <section id="pricing" className="py-20 px-8 bg-[var(--bg-primary)]">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold mb-4 text-center text-[var(--accent-deep)]">Flexible Subscription Plans</h2>
          <p className="text-center text-[var(--text-muted)] mb-16 max-w-2xl mx-auto">Democratizing health data with affordable pricing for India and the world.</p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {plans.map((plan, index) => (
              <SubscriptionWrapper key={index}>
                <div className="card">
                  <div className="align">
                    <span className="red" />
                    <span className="yellow" />
                    <span className="green" />
                  </div>
                  <h1>{plan.title}</h1>
                  <div className="card-content">
                    <div className="price-container">
                       <span className="price">{plan.price}</span>
                       <span className="period">{plan.period}</span>
                    </div>
                    {plan.highlight && <span className="badge">Most Popular</span>}
                    
                    <ul className="features-list">
                      {plan.features.map((feat, i) => (
                        <li key={i}>
                          <CheckCircle size={14} /> {feat}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </SubscriptionWrapper>
            ))}
          </div>
          
          <div className="mt-12 text-center">
            <p className="text-sm text-[var(--text-muted)]">
              * Government, Trust Clinics, and Nonprofits eligible for free Pro plans upon verification.
            </p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 text-center text-sm text-[var(--text-muted)] bg-[var(--bg-primary)]">
        <p>© 2024 Samhita Fusion. All rights reserved.</p>
      </footer>

    </div>
  );
};

// Styled Component for the Cards (Login/Register)
const StyledWrapper = styled.div`
  .cards-container {
    display: flex;
    flex-direction: row;
    gap: 20px;
    justify-content: center;
    margin-top: 2rem;
  }

  .card {
    display: flex;
    align-items: center;
    justify-content: center;
    flex-direction: column;
    text-align: center;
    height: 120px;
    width: 200px;
    border-radius: 15px;
    color: white;
    cursor: pointer;
    transition: 400ms;
    box-shadow: 0 10px 20px rgba(0,0,0,0.1);
  }

  .card p.tip {
    font-size: 1.4em;
    font-weight: 700;
  }

  .card p.second-text {
    font-size: .8em;
    opacity: 0.9;
  }

  .card:hover {
    transform: scale(1.1, 1.1);
    z-index: 20;
  }

  .cards-container:hover > .card:not(:hover) {
    filter: blur(5px);
    transform: scale(0.9, 0.9);
    opacity: 0.7;
  }
  
  @media (max-width: 640px) {
    .cards-container {
        flex-direction: column;
    }
  }
`;

// Styled Component for Subscription Cards
const SubscriptionWrapper = styled.div`
  .card {
    width: 100%;
    height: 160px; /* Initial compact height */
    padding: 1.5rem;
    background: var(--bg-secondary);
    border-radius: 12px;
    backdrop-filter: blur(10px);
    border: 1px solid var(--border-color);
    /* box-shadow: -40px 50px 30px rgba(0, 0, 0, 0.280); removed for clean flat look or adjusted */
    box-shadow: var(--card-shadow);
    transform: skewX(2deg); /* Gentle skew */
    transition: all 0.4s ease;
    overflow: hidden;
    color: var(--text-main);
    display: flex;
    flex-direction: column;
  }

  .card:hover {
    height: 380px; /* Expanded height to show features */
    transform: skew(0deg);
    z-index: 10;
    box-shadow: 0 20px 40px -5px rgba(0, 0, 0, 0.2);
    border-color: var(--accent-primary);
  }

  .align {
    padding: 0;
    margin-bottom: 1rem;
    display: flex;
    flex-direction: row;
    gap: 6px;
    align-self: flex-start;
  }

  .red {
    width: 10px;
    height: 10px;
    border-radius: 50%;
    background-color: #ff605c;
    box-shadow: inset 1px 1px 2px rgba(0, 0, 0, 0.2);
  }

  .yellow {
    width: 10px;
    height: 10px;
    border-radius: 50%;
    background-color: #ffbd44;
    box-shadow: inset 1px 1px 2px rgba(0, 0, 0, 0.2);
  }

  .green {
    width: 10px;
    height: 10px;
    border-radius: 50%;
    background-color: #00ca4e;
    box-shadow: inset 1px 1px 2px rgba(0, 0, 0, 0.2);
  }

  .card h1 {
    text-align: left;
    margin: 0.5rem 0;
    color: var(--accent-deep);
    font-size: 1.25rem;
    font-weight: 800;
    /* text-shadow: -1px 1px 2px rgba(0, 0, 0, 0.1); */
  }
  
  .card-content {
    margin-top: 0.5rem;
  }

  .price-container {
    display: flex;
    align-items: baseline;
    gap: 4px;
    margin-bottom: 0.5rem;
  }

  .price {
    font-size: 2.5rem;
    font-weight: 800;
    color: var(--text-main);
  }
  
  .period {
    font-size: 0.8rem;
    color: var(--text-muted);
  }

  .badge {
    display: inline-block;
    background: var(--accent-secondary);
    color: white;
    font-size: 0.7rem;
    font-weight: bold;
    padding: 2px 8px;
    border-radius: 10px;
    margin-bottom: 1rem;
  }

  .features-list {
    margin-top: 1.5rem;
    opacity: 0; /* Hidden initially */
    transform: translateY(20px);
    transition: all 0.4s ease;
    list-style: none;
    padding: 0;
    display: flex;
    flex-direction: column;
    gap: 0.8rem;
  }

  .features-list li {
    display: flex;
    align-items: center;
    gap: 8px;
    font-size: 0.9rem;
    color: var(--text-muted);
  }
  
  .features-list li svg {
    color: var(--accent-secondary);
    min-width: 14px;
  }

  /* Reveal content on hover */
  .card:hover .features-list {
    opacity: 1;
    transform: translateY(0);
  }
`;

export default LandingPage;
