import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const TestPage = () => {
  const [statements, setStatements] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const saved = sessionStorage.getItem('currentStatements');
    console.log("TestPage useEffect: saved =", saved);
    if (saved) {
      console.log("Using saved statements");
      setStatements(JSON.parse(saved));
      return;
    }

    console.log("Fetching NEW statements");
    const fetchStatements = async () => {
      try {
        const res = await axios.get(`http://localhost:5000/api/test?timestamp=${new Date().getTime()}`);
        setStatements(res.data);
        sessionStorage.setItem('currentStatements', JSON.stringify(res.data));
      } catch (err) {
        console.error(err);
      }
    };
    fetchStatements();
  }, []);

  return (
    <div className="main-container">
      <div className="content-card">
        <h2 className="card-title">Test 1</h2>
        
        {statements.map((s) => (
          <div key={s.id} className="statement-box">
            <div className="statement-text">{s.incorrect}</div>
          </div>
        ))}

        <div className="card-footer">
          <button 
            className="btn-submit" 
            onClick={() => navigate('/edit', { state: { statements } })}
          >
            Edit
          </button>
        </div>
      </div>
      
      <button className="nav-btn-back" onClick={() => navigate(-1)}>Back</button>
    </div>
  );
};

export default TestPage;
