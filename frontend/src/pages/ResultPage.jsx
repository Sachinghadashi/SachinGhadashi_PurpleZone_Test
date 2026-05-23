import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

import checkImg from '../assets/check.png';
import crossImg from '../assets/cross.png';

const ResultPage = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const result = location.state?.result;
  const username = localStorage.getItem('username') || 'Username';

  if (!result) return <div className="main-container">No results available.</div>;

  return (
    <div className="main-container">
      <div className="content-card">
        <h2 className="result-congrats">
          Congratulations: <span>{username}</span>
        </h2>
        
        {result.results.map((r, index) => (
          <div key={r.id} className="result-item">
            <div className="result-text">Corrected statement {index + 1}</div>
            {r.isCorrect ? (
              <img src={checkImg} alt="Correct" className="result-icon" />
            ) : (
              <img src={crossImg} alt="Incorrect" className="result-icon" />
            )}
          </div>
        ))}

        <div className="result-summary">
          You successfully corrected <span>{result.correctCount}/{result.totalCount}</span> errors.
        </div>
      </div>
      <button className="nav-btn-back" onClick={() => navigate(-1)}>Back</button>
      <button className="nav-btn-next" onClick={() => {
        sessionStorage.removeItem('testAnswers');
        sessionStorage.removeItem('currentStatements');
        navigate('/test');
      }}>Restart Test</button>
    </div>
  );
};

export default ResultPage;
