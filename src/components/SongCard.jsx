import { useState } from 'react';
import { Download, ChevronDown, ChevronUp, Music } from 'lucide-react';

export default function SongCard({ song }) {
  const [showLyrics, setShowLyrics] = useState(false);

  return (
    <div className="song-card">
      <div className="cover-art-container">
        {song.imageUrl ? (
          <img src={song.imageUrl} alt={song.title} className="cover-art" />
        ) : (
          <div className="cover-art" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'linear-gradient(135deg, #2d3748, #1a202c)' }}>
            <Music size={64} color="#4a5568" />
          </div>
        )}
      </div>
      
      <div className="song-info">
        <h3 className="song-title">{song.title || 'Untitled Track'}</h3>
        <div className="song-tags">{song.tags || 'Generated'}</div>
        
        {song.audioUrl && (
          <audio controls className="audio-player">
            <source src={song.audioUrl} type="audio/mpeg" />
            Your browser does not support the audio element.
          </audio>
        )}
        
        <div className="card-actions">
          {song.audioUrl && (
            <a 
              href={song.audioUrl} 
              download={`${song.title || 'suno-track'}.mp3`}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary"
            >
              <Download size={18} />
              Download Audio
            </a>
          )}
        </div>

        {song.prompt && (
          <div className="lyrics-container">
            <button 
              className="lyrics-toggle"
              onClick={() => setShowLyrics(!showLyrics)}
            >
              {showLyrics ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
              {showLyrics ? 'Hide Lyrics' : 'Show Lyrics'}
            </button>
            
            {showLyrics && (
              <div className="lyrics-content">
                {song.prompt}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
