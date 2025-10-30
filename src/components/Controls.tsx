import { RefreshCw } from 'lucide-react';

interface ControlsProps {
  dotSize: number;
  onDotSizeChange: (size: number) => void;
  asciiWidth: number;
  onAsciiWidthChange: (width: number) => void;
  onRegenerate: () => void;
  mode: 'ascii' | 'dots';
}

export default function Controls({
  dotSize,
  onDotSizeChange,
  asciiWidth,
  onAsciiWidthChange,
  onRegenerate,
  mode,
}: ControlsProps) {
  return (
    <div className="controls-panel">
      {mode === 'dots' ? (
        <div className="control-group">
          <label htmlFor="dot-size">Dot Size: {dotSize}px</label>
          <input
            id="dot-size"
            type="range"
            min="4"
            max="20"
            value={dotSize}
            onChange={(e) => onDotSizeChange(Number(e.target.value))}
            className="slider"
          />
        </div>
      ) : (
        <div className="control-group">
          <label htmlFor="ascii-width">Width: {asciiWidth} chars</label>
          <input
            id="ascii-width"
            type="range"
            min="50"
            max="200"
            value={asciiWidth}
            onChange={(e) => onAsciiWidthChange(Number(e.target.value))}
            className="slider"
          />
        </div>
      )}

      <button onClick={onRegenerate} className="regenerate-button">
        <RefreshCw size={18} />
        <span>Regenerate</span>
      </button>
    </div>
  );
}
