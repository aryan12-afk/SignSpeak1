import { useState } from 'react';
import SignToText from './components/SignToText';
import TextToSign from './components/TextToSign';
import { Camera, Type } from 'lucide-react';
import './App.css';

function App() {
  const [mode, setMode] = useState('sign-to-text'); // 'sign-to-text' | 'text-to-sign'

  return (
    <div className="app-container">
      <header className="app-header">
        <h1>SignSpeak <span className="beta-tag">AI</span></h1>
        <p className="subtitle">Real-time Sign Language Translation System</p>
      </header>

      <div className="mode-toggle">
        <button
          className={`toggle-btn ${mode === 'sign-to-text' ? 'active' : ''}`}
          onClick={() => setMode('sign-to-text')}
        >
          <Camera size={20} /> Sign to Text
        </button>
        <button
          className={`toggle-btn ${mode === 'text-to-sign' ? 'active' : ''}`}
          onClick={() => setMode('text-to-sign')}
        >
          <Type size={20} /> Text to Sign
        </button>
      </div>

      <main className="content-area">
        {mode === 'sign-to-text' ? <SignToText /> : <TextToSign />}
      </main>

      <footer className="footer">
        <p>&copy; 2026 SignSpeak Project. Powered by MediaPipe & Three.js</p>
      </footer>
    </div>
  );
}

export default App;
