import React, { useState, useEffect } from 'react';
import axios from 'axios';

function ResumeHistory() {
  const [resumes, setResumes] = useState([]);

  useEffect(() => {
    axios.get('http://localhost:5000/api/resumes').then(res => setResumes(res.data));
  }, []);

  return (
    <div>
      <h2>Past Resumes</h2>
      <table>
        <thead>
          <tr>
            <th>ID</th><th>Name</th><th>Email</th><th>Uploaded</th>
          </tr>
        </thead>
        <tbody>
          {resumes.map(r => (
            <tr key={r.id}>
              <td>{r.id}</td><td>{r.name}</td><td>{r.email}</td><td>{r.uploaded_at}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
export default ResumeHistory;
