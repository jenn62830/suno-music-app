import { useState, useEffect, useRef } from 'react';
import { Sparkles, Music, MicOff } from 'lucide-react';
import { generateMusic, getGenerationStatus } from './api';
import SongCard from './components/SongCard';

export default function App() {
  const [prompt, setPrompt] = useState('');
  const [title, setTitle] = useState('');
  const [style, setStyle] = useState('');
  const [instrumental, setInstrumental] = useState(false);
  
  const [isGenerating, setIsGenerating] = useState(false);
  const [status, setStatus] = useState('');
  const [error, setError] = useState('');
  const [songs, setSongs] = useState([]);
  
  const pollingInterval = useRef(null);

  useEffect(() => {
    return () => {
      if (pollingInterval.current) {
        clearInterval(pollingInterval.current);
      }
    };
  }, []);

  const startPolling = (taskId) => {
    setStatus('Task queued... waiting for generation to start.');
    
    pollingInterval.current = setInterval(async () => {
      try {
        const data = await getGenerationStatus(taskId);
        
        // Handle different statuses based on API
        if (data.status === 'SUCCESS') {
          clearInterval(pollingInterval.current);
          setIsGenerating(false);
          setSongs(data.response?.sunoData || []);
          setStatus('');
        } else if (data.status === 'TEXT_SUCCESS') {
          setStatus('Lyrics generated... composing audio.');
        } else if (data.status === 'FIRST_SUCCESS') {
          setStatus('First track generated... finishing up.');
          // Even if partial, we can show what we have
          if (data.response?.sunoData) {
            setSongs(data.response.sunoData);
          }
        } else if (data.status === 'PENDING') {
          setStatus('Composing your track...');
        } else if (data.status.includes('FAIL') || data.status.includes('ERROR')) {
          clearInterval(pollingInterval.current);
          setIsGenerating(false);
          setError(`Generation failed: ${data.status}`);
          setStatus('');
        } else {
          // Fallback for unknown states
          setStatus(`Processing (${data.status})...`);
        }
      } catch (err) {
        // Don't kill polling on single network error, just wait for next tick
        console.error("Polling error:", err);
      }
    }, 5000); // Poll every 5 seconds
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!prompt && !instrumental) {
      setError('Please provide an idea for your song.');
      return;
    }

    if (instrumental && (!style || !title)) {
      setError('Instrumental tracks require a Style and Title.');
      return;
    }

    setError('');
    setIsGenerating(true);
    setStatus('Initializing generation...');
    setSongs([]); // Clear previous results

    try {
      const taskId = await generateMusic({
        prompt,
        instrumental,
        model: 'V5', // Defaulting to latest model
        style,
        title
      });
      
      startPolling(taskId);
    } catch (err) {
      setError(err.message || 'Failed to start generation');
      setIsGenerating(false);
      setStatus('');
    }
  };

  return (
    <div className="container">
      <main className="main-content">
        <header style={{ textAlign: 'center', marginTop: '2rem' }}>
          <h1 className="title">Suno AI Music Generator</h1>
          <p className="subtitle">Turn your ideas into incredible songs with the power of AI.</p>
        </header>

        <div className="glass-panel">
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="prompt">
                {instrumental ? 'Describe the vibe (Optional)' : 'What is your song idea?'}
              </label>
              <textarea
                id="prompt"
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                placeholder={instrumental ? "A fast-paced electronic dance track..." : "A heartfelt ballad about a robot learning to love, acoustic guitar..."}
                required={!instrumental}
                disabled={isGenerating}
              />
            </div>

            <div className="form-group">
              <label htmlFor="title">Title {instrumental && '*'}</label>
              <input
                type="text"
                id="title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g. Neon Nights"
                required={instrumental}
                disabled={isGenerating}
              />
            </div>

            <div className="form-group">
              <label htmlFor="style">Music Style {instrumental && '*'}</label>
              <input
                type="text"
                id="style"
                value={style}
                onChange={(e) => setStyle(e.target.value)}
                placeholder="e.g. Synthwave, Classical, Heavy Metal"
                required={instrumental}
                disabled={isGenerating}
              />
            </div>

            <label className="toggle-group" style={{ pointerEvents: isGenerating ? 'none' : 'auto', opacity: isGenerating ? 0.6 : 1 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                <div style={{ background: 'rgba(255,255,255,0.1)', padding: '0.5rem', borderRadius: '8px' }}>
                  {instrumental ? <MicOff size={20} color="var(--accent-1)" /> : <Music size={20} color="var(--success)" />}
                </div>
                <div>
                  <div style={{ fontWeight: 500, color: 'var(--text-primary)' }}>Instrumental Only</div>
                  <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                    {instrumental ? 'No lyrics will be generated' : 'AI will generate and sing lyrics'}
                  </div>
                </div>
              </div>
              <div className="toggle-switch">
                <input
                  type="checkbox"
                  checked={instrumental}
                  onChange={(e) => setInstrumental(e.target.checked)}
                />
                <span className="slider"></span>
              </div>
            </label>

            {error && (
              <div className="error-message">
                {error}
              </div>
            )}

            <button type="submit" className="btn-primary" disabled={isGenerating}>
              {isGenerating ? (
                <>Generating...</>
              ) : (
                <>
                  <Sparkles size={20} />
                  Create Song
                </>
              )}
            </button>
          </form>
        </div>

        {isGenerating && status && (
          <div className="status-container">
            <div className="spinner"></div>
            <div className="status-text">{status}</div>
            <p style={{ marginTop: '1rem', color: 'var(--text-secondary)' }}>
              This usually takes 30-60 seconds. Please don't close the page.
            </p>
          </div>
        )}

        {songs.length > 0 && (
          <div style={{ width: '100%' }}>
            <h2 className="title" style={{ fontSize: '2rem', textAlign: 'left', margin: '1rem 0 2rem' }}>
              Your Tracks
            </h2>
            <div className="results-container">
              {songs.map((song) => (
                <SongCard key={song.id} song={song} />
              ))}
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
