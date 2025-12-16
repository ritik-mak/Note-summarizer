// client/src/App.jsx
import { useState } from 'react';
import './App.css'; // You can keep default styles or add simple CSS

function App() {
  const [note, setNote] = useState('');
  const [summary, setSummary] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSummarize = async () => {
    if (!note) return;
    setLoading(true);
    setSummary('');
    setErrorMsg('');

    try {
      // Point to your local backend
      const response = await fetch('http://localhost:5000/summarize', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ note }),
      });

      const data = await response.json();
      if (data.summary) {
        setSummary(data.summary);
        setErrorMsg('');
      } else {
        setErrorMsg(data.error || 'Failed to generate summary');
      }
    } catch (err) {
      console.error(err);
      setErrorMsg('Failed to connect to server');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ maxWidth: '600px', margin: '0 auto', padding: '2rem' }}>
      <h1>AI Note Summarizer 📝</h1>
      
      <textarea
        value={note}
        onChange={(e) => setNote(e.target.value)}
        placeholder="Paste your long notes here..."
        style={{ width: '100%', height: '200px', padding: '10px', marginBottom: '10px' }}
      />
      
      <button 
        onClick={handleSummarize} 
        disabled={loading || !note}
        style={{ padding: '10px 20px', cursor: 'pointer' }}
      >
        {loading ? 'Summarizing...' : 'Summarize with AI'}
      </button>

      {summary && (
        <div style={{ marginTop: '20px', padding: '15px', background: '#f4f4f4', borderRadius: '8px', textAlign: 'left' }}>
          <h3>Summary:</h3>
          <div style={{ whiteSpace: 'pre-line' }}>{summary}</div>
        </div>
      )}
      {errorMsg && (
        <div style={{ marginTop: '20px', padding: '15px', background: '#ffecec', borderRadius: '8px', color: '#a33', textAlign: 'left' }}>
          <h3>Error</h3>
          <div>{errorMsg}</div>
        </div>
      )}
    </div>
  );
}

export default App;