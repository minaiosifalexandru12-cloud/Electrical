import { useState } from 'react';
import { X, Moon, Sun, Monitor, Palette } from 'lucide-react';
import { useTheme } from '../contexts/ThemeContext';
import { cn } from '../lib/utils';

interface SettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const SettingsModal = ({ isOpen, onClose }: SettingsModalProps) => {
  const { theme, toggleTheme } = useTheme();
  const [activeTab, setActiveTab] = useState<'appearance' | 'general'>('appearance');

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        onClick={onClose}
      />
      
      {/* Modal */}
      <div className="relative z-10 w-[400px] max-h-[80vh] overflow-hidden rounded-2xl border border-border-primary bg-bg-card shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-border-secondary px-6 py-4">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent-blue/10 text-accent-blue">
              <Palette size={20} />
            </div>
            <div>
              <h2 className="text-base font-bold text-text-primary">Settings</h2>
              <p className="text-[10px] font-medium uppercase tracking-widest text-text-muted">
                Customize your experience
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="flex h-8 w-8 items-center justify-center rounded-lg text-text-muted hover:bg-bg-tertiary hover:text-text-primary transition-all"
          >
            <X size={18} />
          </button>
        </div>

        {/* Tabs */}
        <div className="flex border-b border-border-secondary">
          <button
            onClick={() => setActiveTab('appearance')}
            className={cn(
              'flex-1 px-4 py-3 text-xs font-bold uppercase tracking-wider transition-all border-b-2',
              activeTab === 'appearance'
                ? 'border-accent-blue text-text-primary'
                : 'border-transparent text-text-muted hover:text-text-secondary'
            )}
          >
            Appearance
          </button>
          <button
            onClick={() => setActiveTab('general')}
            className={cn(
              'flex-1 px-4 py-3 text-xs font-bold uppercase tracking-wider transition-all border-b-2',
              activeTab === 'general'
                ? 'border-accent-blue text-text-primary'
                : 'border-transparent text-text-muted hover:text-text-secondary'
            )}
          >
            General
          </button>
        </div>

        {/* Content */}
        <div className="p-6 overflow-y-auto max-h-[calc(80vh-140px)]">
          {activeTab === 'appearance' && (
            <div className="space-y-6">
              {/* Theme Selection */}
              <div>
                <label className="mb-3 block text-[11px] font-semibold uppercase tracking-wider text-text-muted">
                  Color Theme
                </label>
                <div className="grid grid-cols-3 gap-3">
                  {/* Dark Theme */}
                  <button
                    onClick={() => theme !== 'dark' && toggleTheme()}
                    className={cn(
                      'relative overflow-hidden rounded-xl border-2 p-4 transition-all',
                      theme === 'dark'
                        ? 'border-accent-blue bg-accent-blue/10'
                        : 'border-border-secondary bg-bg-secondary hover:border-border-primary'
                    )}
                  >
                    <div className="flex flex-col items-center gap-2">
                      <Moon 
                        size={24} 
                        className={cn(
                          theme === 'dark' ? 'text-accent-blue' : 'text-text-muted'
                        )} 
                      />
                      <span className={cn(
                        'text-xs font-bold',
                        theme === 'dark' ? 'text-text-primary' : 'text-text-muted'
                      )}>
                        Dark
                      </span>
                    </div>
                    {theme === 'dark' && (
                      <div className="absolute top-2 right-2 h-2 w-2 rounded-full bg-accent-blue" />
                    )}
                  </button>

                  {/* Light Theme */}
                  <button
                    onClick={() => theme !== 'light' && toggleTheme()}
                    className={cn(
                      'relative overflow-hidden rounded-xl border-2 p-4 transition-all',
                      theme === 'light'
                        ? 'border-accent-blue bg-accent-blue/10'
                        : 'border-border-secondary bg-bg-secondary hover:border-border-primary'
                    )}
                  >
                    <div className="flex flex-col items-center gap-2">
                      <Sun 
                        size={24} 
                        className={cn(
                          theme === 'light' ? 'text-accent-blue' : 'text-text-muted'
                        )} 
                      />
                      <span className={cn(
                        'text-xs font-bold',
                        theme === 'light' ? 'text-text-primary' : 'text-text-muted'
                      )}>
                        Light
                      </span>
                    </div>
                    {theme === 'light' && (
                      <div className="absolute top-2 right-2 h-2 w-2 rounded-full bg-accent-blue" />
                    )}
                  </button>

                  {/* System Theme (placeholder) */}
                  <button
                    className={cn(
                      'relative overflow-hidden rounded-xl border-2 p-4 transition-all opacity-50 cursor-not-allowed',
                      'border-border-secondary bg-bg-secondary'
                    )}
                  >
                    <div className="flex flex-col items-center gap-2">
                      <Monitor size={24} className="text-text-muted" />
                      <span className="text-xs font-bold text-text-muted">
                        System
                      </span>
                    </div>
                    <div className="absolute inset-0 flex items-center justify-center bg-bg-card/50">
                      <span className="text-[10px] font-bold text-text-muted">Soon</span>
                    </div>
                  </button>
                </div>
              </div>

              {/* Theme Preview */}
              <div className="rounded-xl border border-border-secondary bg-bg-secondary p-4">
                <label className="mb-3 block text-[11px] font-semibold uppercase tracking-wider text-text-muted">
                  Preview
                </label>
                <div className={cn(
                  'rounded-lg overflow-hidden border transition-all',
                  theme === 'dark' ? 'bg-bg-primary border-border-primary' : 'bg-white border-border-primary'
                )}>
                  <div className={cn(
                    'h-8 flex items-center px-3 gap-2',
                    theme === 'dark' ? 'bg-bg-secondary' : 'bg-bg-tertiary'
                  )}>
                    <div className="h-2 w-2 rounded-full bg-accent-red" />
                    <div className="h-2 w-2 rounded-full bg-accent-yellow" />
                    <div className="h-2 w-2 rounded-full bg-accent-green" />
                  </div>
                  <div className="p-3 space-y-2">
                    <div className={cn(
                      'h-2 rounded',
                      theme === 'dark' ? 'bg-bg-tertiary' : 'bg-bg-tertiary'
                    )} />
                    <div className={cn(
                      'h-2 w-2/3 rounded',
                      theme === 'dark' ? 'bg-bg-tertiary' : 'bg-bg-tertiary'
                    )} />
                  </div>
                </div>
              </div>

              {/* Info */}
              <div className="flex items-start gap-3 rounded-xl border border-accent-blue/20 bg-accent-blue/5 p-4">
                <div className="h-5 w-5 shrink-0 rounded-full bg-accent-blue/20 text-accent-blue flex items-center justify-center text-[10px] font-bold">
                  i
                </div>
                <p className="text-[10px] text-text-muted leading-relaxed">
                  Theme changes are applied instantly and saved to your browser. 
                  The setting persists across page reloads.
                </p>
              </div>
            </div>
          )}

          {activeTab === 'general' && (
            <div className="space-y-4">
              <div className="text-center py-8">
                <div className="mb-3 flex justify-center">
                  <Monitor size={32} className="text-text-muted opacity-50" />
                </div>
                <p className="text-sm font-bold text-text-primary">General Settings</p>
                <p className="text-[10px] text-text-muted mt-1">Coming soon...</p>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="border-t border-border-secondary px-6 py-4">
          <button
            onClick={onClose}
            className="w-full rounded-xl bg-accent-blue py-2.5 text-xs font-bold uppercase tracking-wider text-white hover:bg-accent-blue/90 transition-all"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
};

export default SettingsModal;
