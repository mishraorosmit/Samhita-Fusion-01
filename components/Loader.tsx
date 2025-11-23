import React from 'react';
import styled from 'styled-components';

const Loader: React.FC = () => {
  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center bg-[var(--bg-primary)] transition-colors duration-300">
      <StyledWrapper>
        <div className="card">
          <div className="loader">
            <p>initializing</p>
            <div className="words">
              <span className="word">Security</span>
              <span className="word">AI Engine</span>
              <span className="word">Datasets</span>
              <span className="word">Network</span>
              <span className="word">Security</span>
            </div>
          </div>
        </div>
      </StyledWrapper>
    </div>
  );
}

const StyledWrapper = styled.div`
  .card {
    /* Use theme variable for background to match app theme */
    background-color: var(--bg-secondary);
    padding: 1rem 2rem;
    border-radius: 1.25rem;
    box-shadow: var(--card-shadow);
    border: 1px solid var(--border-color);
  }
  
  .loader {
    color: var(--text-muted);
    font-family: "Poppins", sans-serif;
    font-weight: 500;
    font-size: 25px;
    -webkit-box-sizing: content-box;
    box-sizing: content-box;
    height: 40px;
    padding: 10px 10px;
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    border-radius: 8px;
  }

  .words {
    overflow: hidden;
    position: relative;
  }
  
  /* Mask gradient adapted to theme background */
  .words::after {
    content: "";
    position: absolute;
    inset: 0;
    background: linear-gradient(
      var(--bg-secondary) 10%,
      transparent 30%,
      transparent 70%,
      var(--bg-secondary) 90%
    );
    z-index: 20;
  }

  .word {
    display: block;
    height: 100%;
    padding-left: 10px;
    color: var(--accent-primary);
    animation: spin_4991 4s infinite;
  }

  @keyframes spin_4991 {
    10% {
      -webkit-transform: translateY(-102%);
      transform: translateY(-102%);
    }

    25% {
      -webkit-transform: translateY(-100%);
      transform: translateY(-100%);
    }

    35% {
      -webkit-transform: translateY(-202%);
      transform: translateY(-202%);
    }

    50% {
      -webkit-transform: translateY(-200%);
      transform: translateY(-200%);
    }

    60% {
      -webkit-transform: translateY(-302%);
      transform: translateY(-302%);
    }

    75% {
      -webkit-transform: translateY(-300%);
      transform: translateY(-300%);
    }

    85% {
      -webkit-transform: translateY(-402%);
      transform: translateY(-402%);
    }

    100% {
      -webkit-transform: translateY(-400%);
      transform: translateY(-400%);
    }
  }`;

export default Loader;