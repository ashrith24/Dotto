import { Type, Circle } from 'lucide-react';

interface ModeSwitchProps {
  mode: 'ascii' | 'dots';
  onModeChange: (mode: 'ascii' | 'dots') => void;
}

export default function ModeSwitch({ mode, onModeChange }: ModeSwitchProps) {
  return (
    <div className="mode-switch">
      <button
        className={`mode-button ${mode === 'ascii' ? 'active' : ''}`}
        onClick={() => onModeChange('ascii')}
      >
        <Type size={20} />
        <span>Text Mode</span>
      </button>
      <button
        className={`mode-button ${mode === 'dots' ? 'active' : ''}`}
        onClick={() => onModeChange('dots')}
      >
        <Circle size={20} />
        <span>Dots Mode</span>
      </button>
    </div>
  );
}
