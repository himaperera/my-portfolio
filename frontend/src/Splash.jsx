import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const NAME = 'HIMAYA';

function Splash({ onComplete }) {
  const [typed, setTyped] = useState('');
  const [done, setDone] = useState(false);

  // Type the name out letter by letter
  useEffect(() => {
    let i = 0;
    const typeInterval = setInterval(() => {
      i++;
      setTyped(NAME.slice(0, i));
      if (i === NAME.length) {
        clearInterval(typeInterval);
        setTimeout(() => setDone(true), 550);
      }
    }, 75);
    return () => clearInterval(typeInterval);
  }, []);

  // Once the reveal animation starts, tell the parent when to unmount
  useEffect(() => {
    if (done) {
      const t = setTimeout(onComplete, 850);
      return () => clearTimeout(t);
    }
  }, [done, onComplete]);

  return (
    <motion.div
      className="splash-screen"
      initial={{ y: 0 }}
      animate={done ? { y: '-100%' } : { y: 0 }}
      transition={{ duration: 0.85, ease: [0.76, 0, 0.24, 1] }}
    >
      <div className="splash-scanline" />

      <motion.div
        className="splash-topline"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2, duration: 0.4 }}
      >
        <span className="splash-dot" /> booting portfolio.exe
      </motion.div>

      {/* Styled to match the neon purple/pink gradient typography from your main page */}
      <h1 className="splash-name">
        <span className="splash-typed-text">{typed}</span>
        <span className="splash-cursor">_</span>
      </h1>

      <motion.div
        className="splash-bottomline"
        initial={{ opacity: 0 }}
        animate={{ opacity: done ? 1 : 0.5 }}
        transition={{ duration: 0.4 }}
      >
        {done ? 'welcome.' : 'loading assets...'}
      </motion.div>
    </motion.div>
  );
}

export default Splash;