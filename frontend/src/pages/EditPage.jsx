import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import axios from 'axios';

const EditPage = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const statements = location.state?.statements || [];
  const [answers, setAnswers] = useState(() => {
    const saved = sessionStorage.getItem('testAnswers');
    if (saved) {
      const parsed = JSON.parse(saved);
      // Only use saved answers if they match the current test statements
      if (statements.length > 0 && parsed.length > 0 && parsed[0].id === statements[0].id) {
        return parsed;
      }
    }
    return statements.map(s => ({ id: s.id, text: s.incorrect }));
  });

  React.useEffect(() => {
    sessionStorage.setItem('testAnswers', JSON.stringify(answers));
  }, [answers]);

  const handleChange = (id, text) => {
    setAnswers(prev => prev.map(a => a.id === id ? { ...a, text } : a));
  };

  const handleSubmit = async () => {
    try {
      const username = localStorage.getItem('username') || 'UnknownUser';
      const res = await axios.post('http://localhost:5000/api/test/submit', { answers, username });
      navigate('/result', { state: { result: res.data } });
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="main-container">
      <div className="content-card">
        <h2 className="card-title">Test 1</h2>
        
        {answers.map((a) => (
          <div key={a.id} className="statement-box">
            <input 
              type="text" 
              className="statement-input"
              value={a.text}
              onChange={(e) => handleChange(a.id, e.target.value)}
            />
          </div>
        ))}

        <div className="card-footer">
          <button className="btn-submit" onClick={handleSubmit}>
            Submit
          </button>
        </div>
      </div>
      <button className="nav-btn-back" onClick={() => {
        sessionStorage.removeItem('testAnswers');
        sessionStorage.removeItem('currentStatements');
        navigate('/test');
      }}>Back</button>
    </div>
  );
};

export default EditPage;
