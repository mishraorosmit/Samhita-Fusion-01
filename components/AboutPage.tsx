
import React from 'react';
import styled from 'styled-components';
import { ArrowLeft } from 'lucide-react';

interface AboutPageProps {
  onBack: () => void;
}

const AboutPage: React.FC<AboutPageProps> = ({ onBack }) => {
  return (
    <div className="h-screen w-screen flex flex-col items-center justify-center bg-[var(--bg-primary)] overflow-hidden relative">
      <button 
        onClick={onBack}
        className="absolute top-6 left-6 z-50 flex items-center gap-2 px-4 py-2 rounded-full bg-[var(--bg-secondary)] text-[var(--text-main)] shadow-lg hover:bg-[var(--accent-primary)] hover:text-white transition-all"
      >
        <ArrowLeft size={20} />
        Back
      </button>

      <StyledWrapper>
        <div className="container noselect">
          <div className="canvas">
            {[...Array(25)].map((_, i) => (
              <div key={i} className={`tracker tr-${i + 1}`} />
            ))}
            
            <div id="card">
              <div className="content-scroll">
                <h2 className="title-text">Samhita Fusion</h2>
                <p className="subtitle-text">Integrative Health Data Network</p>
                
                <div className="details space-y-6 text-left mt-8 px-8">
                  <p>
                    <strong>Our Mission:</strong> To bridge the gap between Allopathy, Homeopathy, and Traditional Medicine through secure data fusion and AI-powered standardization.
                  </p>
                  <p>
                    <strong>The Problem:</strong> Medical systems operate in silos. Valuable insights from traditional practices are often lost due to lack of standardized data structures.
                  </p>
                  <p>
                    <strong>Our Solution:</strong> An intelligent engine that maps diverse regional terminologies to WHO Traditional Medicine (TM) codes, enabling global research and cross-disciplinary discovery.
                  </p>
                  <p>
                    <strong>For Researchers:</strong> Access de-identified, unified datasets to find rare trends and therapy synergies.
                  </p>
                </div>
                
                <p id="prompt">MOUSE OVER TO TILT</p>
              </div>
            </div>
          </div>
        </div>
      </StyledWrapper>
    </div>
  );
}

const StyledWrapper = styled.div`
  /* Full screen container logic */
  .container {
    position: relative;
    width: 90vw;
    height: 85vh;
    transition: 200ms;
    max-width: 1600px; 
  }

  .container:active {
    transform: scale(0.99); /* Subtle press effect */
  }

  #card {
    position: absolute;
    inset: 0;
    z-index: 0;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    border-radius: 30px; /* Larger radius for larger card */
    transition: 700ms;
    background: linear-gradient(135deg, var(--bg-secondary) 0%, var(--bg-tertiary) 100%);
    border: 1px solid var(--border-color);
    box-shadow: var(--card-shadow);
    overflow: hidden;
  }

  /* Content Styling */
  .content-scroll {
    padding: 4rem 2rem;
    height: 100%;
    width: 100%;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center; /* Center content vertically */
    overflow-y: auto;
    color: var(--text-main);
    z-index: 5;
  }

  .title-text {
    font-size: 3.5rem; /* Much larger title */
    font-weight: 800;
    background: linear-gradient(45deg, var(--accent-deep), var(--accent-primary));
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    margin-bottom: 1rem;
    text-align: center;
    line-height: 1.1;
  }

  .subtitle-text {
    color: var(--accent-secondary);
    font-weight: 600;
    font-size: 1.5rem;
    margin-bottom: 2rem;
    text-align: center;
    letter-spacing: 1px;
  }

  .details {
    font-size: 1.25rem; /* Larger body text */
    max-width: 900px;
    line-height: 1.8;
  }

  .details p {
    color: var(--text-muted);
    margin-bottom: 20px;
  }

  .details strong {
    color: var(--accent-deep);
    font-size: 1.3rem;
  }
  
  @media (max-width: 768px) {
    .title-text { font-size: 2rem; }
    .subtitle-text { font-size: 1.2rem; }
    .details { font-size: 1rem; }
    .container { width: 95vw; height: 80vh; }
  }

  /* ... Tracker logic ... */
  .tracker {
    position: absolute;
    z-index: 200;
    width: 100%;
    height: 100%;
  }

  .tracker:hover {
    cursor: pointer;
  }

  .tracker:hover ~ #card #prompt {
    opacity: 0;
  }

  .tracker:hover ~ #card {
    transition: 300ms;
    filter: brightness(1.02);
    box-shadow: 0 30px 60px rgba(0,0,0,0.3);
  }

  .container:hover #card::before {
    transition: 200ms;
    content: '';
    opacity: 80%;
  }

  .canvas {
    perspective: 1500px; /* Increased perspective for larger object */
    inset: 0;
    z-index: 200;
    position: absolute;
    display: grid;
    grid-template-columns: repeat(5, 1fr);
    grid-template-rows: repeat(5, 1fr);
    gap: 0px 0px;
  }

  /* Grid Areas */
  .tr-1 { grid-area: 1 / 1 / 2 / 2; }
  .tr-2 { grid-area: 1 / 2 / 2 / 3; }
  .tr-3 { grid-area: 1 / 3 / 2 / 4; }
  .tr-4 { grid-area: 1 / 4 / 2 / 5; }
  .tr-5 { grid-area: 1 / 5 / 2 / 6; }
  .tr-6 { grid-area: 2 / 1 / 3 / 2; }
  .tr-7 { grid-area: 2 / 2 / 3 / 3; }
  .tr-8 { grid-area: 2 / 3 / 3 / 4; }
  .tr-9 { grid-area: 2 / 4 / 3 / 5; }
  .tr-10 { grid-area: 2 / 5 / 3 / 6; }
  .tr-11 { grid-area: 3 / 1 / 4 / 2; }
  .tr-12 { grid-area: 3 / 2 / 4 / 3; }
  .tr-13 { grid-area: 3 / 3 / 4 / 4; }
  .tr-14 { grid-area: 3 / 4 / 4 / 5; }
  .tr-15 { grid-area: 3 / 5 / 4 / 6; }
  .tr-16 { grid-area: 4 / 1 / 5 / 2; }
  .tr-17 { grid-area: 4 / 2 / 5 / 3; }
  .tr-18 { grid-area: 4 / 3 / 5 / 4; }
  .tr-19 { grid-area: 4 / 4 / 5 / 5; }
  .tr-20 { grid-area: 4 / 5 / 5 / 6; }
  .tr-21 { grid-area: 5 / 1 / 6 / 2; }
  .tr-22 { grid-area: 5 / 2 / 6 / 3; }
  .tr-23 { grid-area: 5 / 3 / 6 / 4; }
  .tr-24 { grid-area: 5 / 4 / 6 / 5; }
  .tr-25 { grid-area: 5 / 5 / 6 / 6; }

  #prompt {
    bottom: 30px;
    left: 50%;
    transform: translateX(-50%);
    z-index: 20;
    font-size: 16px;
    font-weight: bold;
    letter-spacing: 4px;
    transition: 300ms ease-in-out-out;
    position: absolute;
    color: var(--text-muted);
    opacity: 0.5;
    pointer-events: none;
  }

  /* Subtle Rotations for massive card */
  .tr-1:hover ~ #card { transform: rotateX(5deg) rotateY(-5deg) rotateZ(0deg); }
  .tr-2:hover ~ #card { transform: rotateX(5deg) rotateY(-2.5deg) rotateZ(0deg); }
  .tr-3:hover ~ #card { transform: rotateX(5deg) rotateY(0deg) rotateZ(0deg); }
  .tr-4:hover ~ #card { transform: rotateX(5deg) rotateY(2.5deg) rotateZ(0deg); }
  .tr-5:hover ~ #card { transform: rotateX(5deg) rotateY(5deg) rotateZ(0deg); }
  
  .tr-6:hover ~ #card { transform: rotateX(2.5deg) rotateY(-5deg) rotateZ(0deg); }
  .tr-7:hover ~ #card { transform: rotateX(2.5deg) rotateY(-2.5deg) rotateZ(0deg); }
  .tr-8:hover ~ #card { transform: rotateX(2.5deg) rotateY(0deg) rotateZ(0deg); }
  .tr-9:hover ~ #card { transform: rotateX(2.5deg) rotateY(2.5deg) rotateZ(0deg); }
  .tr-10:hover ~ #card { transform: rotateX(2.5deg) rotateY(5deg) rotateZ(0deg); }
  
  .tr-11:hover ~ #card { transform: rotateX(0deg) rotateY(-5deg) rotateZ(0deg); }
  .tr-12:hover ~ #card { transform: rotateX(0deg) rotateY(-2.5deg) rotateZ(0deg); }
  .tr-13:hover ~ #card { transform: rotateX(0deg) rotateY(0deg) rotateZ(0deg); }
  .tr-14:hover ~ #card { transform: rotateX(0deg) rotateY(2.5deg) rotateZ(0deg); }
  .tr-15:hover ~ #card { transform: rotateX(0deg) rotateY(5deg) rotateZ(0deg); }
  
  .tr-16:hover ~ #card { transform: rotateX(-2.5deg) rotateY(-5deg) rotateZ(0deg); }
  .tr-17:hover ~ #card { transform: rotateX(-2.5deg) rotateY(-2.5deg) rotateZ(0deg); }
  .tr-18:hover ~ #card { transform: rotateX(-2.5deg) rotateY(0deg) rotateZ(0deg); }
  .tr-19:hover ~ #card { transform: rotateX(-2.5deg) rotateY(2.5deg) rotateZ(0deg); }
  .tr-20:hover ~ #card { transform: rotateX(-2.5deg) rotateY(5deg) rotateZ(0deg); }
  
  .tr-21:hover ~ #card { transform: rotateX(-5deg) rotateY(-5deg) rotateZ(0deg); }
  .tr-22:hover ~ #card { transform: rotateX(-5deg) rotateY(-2.5deg) rotateZ(0deg); }
  .tr-23:hover ~ #card { transform: rotateX(-5deg) rotateY(0deg) rotateZ(0deg); }
  .tr-24:hover ~ #card { transform: rotateX(-5deg) rotateY(2.5deg) rotateZ(0deg); }
  .tr-25:hover ~ #card { transform: rotateX(-5deg) rotateY(5deg) rotateZ(0deg); }

  .noselect {
    -webkit-touch-callout: none;
    -webkit-user-select: none;
    -moz-user-select: none;
    -ms-user-select: none;
    user-select: none;
  }
`;

export default AboutPage;
