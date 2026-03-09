import React, { useState, useEffect } from 'react';
import { Copy, Check, Palette } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function App() {
  const [color, setColor] = useState('#6366f1');
  const [copied, setCopied] = useState(false);
  const [rgb, setRgb] = useState({ r: 99, g: 102, b: 241 });

  useEffect(() => {
    // Convert HEX to RGB
    const hex = color.replace('#', '');
    const r = parseInt(hex.substring(0, 2), 16);
    const g = parseInt(hex.substring(2, 4), 16);
    const b = parseInt(hex.substring(4, 6), 16);
    setRgb({ r, g, b });
  }, [color]);

  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(color.toUpperCase());
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy!', err);
    }
  };

  return (
    <div className="min-h-screen bg-stone-50 text-stone-900 font-sans selection:bg-indigo-100">
      {/* Header */}
      <header className="py-12 px-4 text-center">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="max-w-2xl mx-auto"
        >
          <div className="flex items-center justify-center gap-3 mb-4">
            <Palette className="w-10 h-10 text-indigo-600" />
            <h1 className="text-4xl font-bold tracking-tight text-stone-900 sm:text-5xl">
              Color Picker Tool
            </h1>
          </div>
          <p className="text-lg text-stone-600 leading-relaxed">
            Select, preview, and copy colors for your next design or development project. 
            A simple tool for creative minds.
          </p>
        </motion.div>
      </header>

      {/* Main Content */}
      <main className="max-w-4xl mx-auto px-4 pb-20">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
          
          {/* Picker Section */}
          <motion.section 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="bg-white p-8 rounded-3xl shadow-sm border border-stone-200"
          >
            <h2 className="text-xl font-semibold mb-6 flex items-center gap-2">
              <span className="w-2 h-6 bg-indigo-600 rounded-full"></span>
              Pick a Color
            </h2>
            
            <div className="space-y-6">
              <div className="relative group">
                <input
                  type="color"
                  value={color}
                  onChange={(e) => setColor(e.target.value)}
                  className="w-full h-48 rounded-2xl cursor-pointer border-none p-0 bg-transparent overflow-hidden"
                  id="color-input"
                />
                <div className="absolute inset-0 pointer-events-none rounded-2xl border-4 border-white/20 group-hover:border-white/40 transition-colors"></div>
              </div>

              <div className="flex flex-col gap-4">
                <label htmlFor="color-input" className="text-sm font-medium text-stone-500 uppercase tracking-wider">
                  Select manually or use the picker
                </label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={color.toUpperCase()}
                    onChange={(e) => {
                      const val = e.target.value;
                      if (/^#[0-9A-F]{0,6}$/i.test(val)) {
                        setColor(val);
                      }
                    }}
                    className="flex-1 bg-stone-100 border-none rounded-xl px-4 py-3 font-mono text-lg focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
                    placeholder="#000000"
                  />
                </div>
              </div>
            </div>
          </motion.section>

          {/* Preview Section */}
          <motion.section 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="bg-white p-8 rounded-3xl shadow-sm border border-stone-200 h-full"
          >
            <h2 className="text-xl font-semibold mb-6 flex items-center gap-2">
              <span className="w-2 h-6 bg-emerald-500 rounded-full"></span>
              Preview & Codes
            </h2>

            <div className="space-y-8">
              {/* Large Preview Box */}
              <div 
                className="w-full h-40 rounded-2xl shadow-inner transition-colors duration-300 relative overflow-hidden"
                style={{ backgroundColor: color }}
              >
                <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent"></div>
              </div>

              {/* Color Codes */}
              <div className="space-y-4">
                <div className="flex items-center justify-between p-4 bg-stone-50 rounded-2xl border border-stone-100">
                  <div>
                    <span className="text-xs font-bold text-stone-400 uppercase tracking-widest block mb-1">HEX Code</span>
                    <span className="text-2xl font-mono font-medium">{color.toUpperCase()}</span>
                  </div>
                  <button
                    onClick={copyToClipboard}
                    className="p-3 bg-white border border-stone-200 rounded-xl hover:bg-stone-50 hover:border-indigo-300 text-stone-600 hover:text-indigo-600 transition-all shadow-sm active:scale-95 relative"
                    title="Copy HEX Code"
                  >
                    <AnimatePresence mode="wait">
                      {copied ? (
                        <motion.div
                          key="check"
                          initial={{ scale: 0.5, opacity: 0 }}
                          animate={{ scale: 1, opacity: 1 }}
                          exit={{ scale: 0.5, opacity: 0 }}
                        >
                          <Check className="w-6 h-6 text-emerald-500" />
                        </motion.div>
                      ) : (
                        <motion.div
                          key="copy"
                          initial={{ scale: 0.5, opacity: 0 }}
                          animate={{ scale: 1, opacity: 1 }}
                          exit={{ scale: 0.5, opacity: 0 }}
                        >
                          <Copy className="w-6 h-6" />
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </button>
                </div>

                <div className="p-4 bg-stone-50 rounded-2xl border border-stone-100">
                  <span className="text-xs font-bold text-stone-400 uppercase tracking-widest block mb-1">RGB Values</span>
                  <div className="flex gap-4">
                    <div className="flex-1">
                      <span className="text-xs text-stone-400 block">Red</span>
                      <span className="text-xl font-mono">{rgb.r}</span>
                    </div>
                    <div className="flex-1 border-l border-stone-200 pl-4">
                      <span className="text-xs text-stone-400 block">Green</span>
                      <span className="text-xl font-mono">{rgb.g}</span>
                    </div>
                    <div className="flex-1 border-l border-stone-200 pl-4">
                      <span className="text-xs text-stone-400 block">Blue</span>
                      <span className="text-xl font-mono">{rgb.b}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Copy Success Message */}
              <AnimatePresence>
                {copied && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    className="bg-emerald-500 text-white text-center py-2 rounded-xl text-sm font-medium shadow-lg shadow-emerald-200"
                  >
                    Color code copied to clipboard!
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.section>
        </div>
      </main>

      {/* Footer */}
      <footer className="py-12 px-4 border-t border-stone-200 bg-white text-center">
        <p className="text-stone-500 text-sm">
          Made with <span className="text-rose-500">❤️</span> using React, Tailwind CSS and Lucide.
        </p>
        <p className="text-stone-400 text-xs mt-2 uppercase tracking-widest">
          &copy; {new Date().getFullYear()} Color Picker Tool
        </p>
      </footer>
    </div>
  );
}
