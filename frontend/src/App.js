import React, { useState } from 'react';
import ResumeUpload from './components/ResumeUpload';
import ResumeHistory from './components/ResumeHistory';

function App() {
  const [tab, setTab] = useState('upload');

  return (
    <div className="App">
      <h1>Resume Analyzer</h1>
      <div className="tabs">
        <button onClick={() => setTab('upload')}>Upload Resume</button>
        <button onClick={() => setTab('history')}>History</button>
      </div>
      {tab === 'upload' ? <ResumeUpload /> : <ResumeHistory />}
    </div>
  );
}
export default App;
