import { Copy, Download, Check } from 'lucide-react';
import { useState } from 'react';

interface OutputProps {
  mode: 'ascii' | 'dots';
  asciiText: string;
  dotsImage: string;
}

export default function Output({ mode, asciiText, dotsImage }: OutputProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    if (mode === 'ascii' && asciiText) {
      await navigator.clipboard.writeText(asciiText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleDownload = () => {
    if (mode === 'dots' && dotsImage) {
      const link = document.createElement('a');
      link.href = dotsImage;
      link.download = 'dotted-art.png';
      link.click();
    }
  };

  if (!asciiText && !dotsImage) {
    return (
      <div className="output-placeholder">
        <p>Upload an image to get started</p>
      </div>
    );
  }

  return (
    <div className="output-container">
      {mode === 'ascii' && asciiText && (
        <>
          <div className="output-header">
            <h3>ASCII Art</h3>
            <button onClick={handleCopy} className="action-button">
              {copied ? <Check size={18} /> : <Copy size={18} />}
              <span>{copied ? 'Copied!' : 'Copy'}</span>
            </button>
          </div>
          <pre className="ascii-output" style={{WebkitUserSelect:'text', userSelect:'text'}}>{asciiText}</pre>
          {mode === 'ascii' && (
            <div style={{marginTop:'0.5rem', fontSize:'0.92em', color:'#b2b1c6', textAlign:'right'}}>
              <small>Tip: WhatsApp text may look best with wider font, and works best when pasted as plain text.</small>
            </div>
          )}
        </>
      )}

      {mode === 'dots' && dotsImage && (
        <>
          <div className="output-header">
            <h3>Dotted Art</h3>
            <button onClick={handleDownload} className="action-button">
              <Download size={18} />
              <span>Download</span>
            </button>
          </div>
          <div className="dots-output">
            <img src={dotsImage} alt="Dotted Art" />
          </div>
        </>
      )}
    </div>
  );
}
