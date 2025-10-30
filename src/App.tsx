import { useState, useRef, useEffect } from 'react';
import ImageUpload from './components/ImageUpload';
import ModeSwitch from './components/ModeSwitch';
import Controls from './components/Controls';
import Output from './components/Output';
import { imageToASCII, imageToDots } from './utils/imageProcessing';
import { Trash2 } from 'lucide-react';

function App() {
  const [mode, setMode] = useState<'ascii' | 'dots'>('ascii');
  const [imageDataUrl, setImageDataUrl] = useState<string>('');
  const [asciiText, setAsciiText] = useState<string>('');
  const [dotsImage, setDotsImage] = useState<string>('');
  const [dotSize, setDotSize] = useState<number>(8);
  const [asciiWidth, setAsciiWidth] = useState<number>(100);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const processImage = (dataUrl: string) => {
    const img = new Image();
    img.onload = () => {
      const canvas = canvasRef.current;
      if (!canvas) return;

      const maxWidth = 800;
      const maxHeight = 600;
      let width = img.width;
      let height = img.height;

      if (width > maxWidth) {
        height = (height * maxWidth) / width;
        width = maxWidth;
      }
      if (height > maxHeight) {
        width = (width * maxHeight) / height;
        height = maxHeight;
      }

      canvas.width = width;
      canvas.height = height;

      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      ctx.drawImage(img, 0, 0, width, height);
      generateOutput();
    };
    img.src = dataUrl;
  };

  const generateOutput = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    if (mode === 'ascii') {
      const ascii = imageToASCII(canvas, asciiWidth, 100);
      setAsciiText(ascii);
    } else {
      const dots = imageToDots(canvas, dotSize);
      setDotsImage(dots);
    }
  };

  const handleImageUpload = (dataUrl: string) => {
    setImageDataUrl(dataUrl);
    processImage(dataUrl);
  };

  const handleModeChange = (newMode: 'ascii' | 'dots') => {
    setMode(newMode);
    if (imageDataUrl) {
      generateOutput();
    }
  };

  useEffect(() => {
    if (imageDataUrl) {
      generateOutput();
    }
  }, [mode, dotSize, asciiWidth]);

  return (
    <div className="app">
      <canvas ref={canvasRef} style={{ display: 'none' }} />

      <header className="navbar">
        <h1 className="logo">Dotto</h1>
        <p className="tagline">Transform images into art</p>
      </header>

      <main className="container">
        <ImageUpload onImageUpload={handleImageUpload} />

        <ModeSwitch mode={mode} onModeChange={handleModeChange} />

        {imageDataUrl && (
          <button
            className="action-button"
            style={{background: '#FC466B', color: 'white', marginBottom: '1rem', float: 'right'}}
            onClick={() => {
              setImageDataUrl('');
              setAsciiText('');
              setDotsImage('');
            }}
            title="Delete or clear current image"
          >
            <Trash2 size={18} /> Delete
          </button>
        )}

        {imageDataUrl && (
          <Controls
            dotSize={dotSize}
            onDotSizeChange={setDotSize}
            asciiWidth={asciiWidth}
            onAsciiWidthChange={setAsciiWidth}
            onRegenerate={generateOutput}
            mode={mode}
          />
        )}

        <Output mode={mode} asciiText={asciiText} dotsImage={dotsImage} />
      </main>
    </div>
  );
}

export default App;
